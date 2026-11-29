import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { config } from '../../config/env.js';
import { Repository, UserRecord } from '../../database/repository.js';
import { getSmsProvider } from './sms.provider.js';
import { Logger } from '../../common/logger.js';

export class AuthService {
  private static smsProvider = getSmsProvider();

  static normalizePhoneNumber(phone: string): string {
    const cleaned = phone.replace(/[^0-9+]/g, '');
    if (cleaned.startsWith('+91')) {
      return cleaned;
    }
    if (cleaned.startsWith('91') && cleaned.length === 12) {
      return `+${cleaned}`;
    }
    if (cleaned.length === 10) {
      return `+91${cleaned}`;
    }
    return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
  }

  static hashOtp(code: string, phoneNumber: string): string {
    return crypto
      .createHmac('sha256', config.jwt.accessSecret)
      .update(`${phoneNumber}:${code}`)
      .digest('hex');
  }

  static async sendOtp(phoneNumber: string, purpose: string = 'LOGIN'): Promise<{ success: boolean; message: string; cooldownSeconds: number }> {
    const normalizedPhone = this.normalizePhoneNumber(phoneNumber);

    if (normalizedPhone.length < 12) {
      throw new Error('Please enter a valid 10-digit mobile number with country code');
    }

    // Check resend cooldown
    const existing = await Repository.getLatestOtpChallenge(normalizedPhone);
    if (existing && !existing.verifiedAt) {
      const timeSinceLastOtp = Date.now() - new Date(existing.createdAt || existing.expiresAt.getTime() - 5 * 60 * 1000).getTime();
      if (timeSinceLastOtp < 60 * 1000) {
        const remainingCooldown = Math.ceil((60 * 1000 - timeSinceLastOtp) / 1000);
        throw new Error(`Please wait ${remainingCooldown}s before requesting a new OTP`);
      }
    }

    // Generate cryptographically secure 6-digit OTP code
    const rawOtp = config.env === 'development' && normalizedPhone === '+919876543210' 
      ? '123456' 
      : crypto.randomInt(100000, 999999).toString();

    const codeHash = this.hashOtp(rawOtp, normalizedPhone);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await Repository.saveOtpChallenge(normalizedPhone, codeHash, expiresAt);

    // Send through SMS Provider
    await this.smsProvider.sendOTP(normalizedPhone, rawOtp);

    await Repository.logAudit(null, 'OTP_SENT', 'USER_AUTH', normalizedPhone, { purpose });

    return {
      success: true,
      message: 'OTP sent successfully to your mobile number',
      cooldownSeconds: 60,
    };
  }

  static async verifyOtp(
    phoneNumber: string,
    code: string,
    requestedRole: 'WORKER' | 'OWNER' = 'WORKER',
    fullName?: string
  ): Promise<{
    user: UserRecord;
    accessToken: string;
    refreshToken: string;
    isNewUser: boolean;
  }> {
    const normalizedPhone = this.normalizePhoneNumber(phoneNumber);
    const challenge = await Repository.getLatestOtpChallenge(normalizedPhone);

    if (!challenge) {
      throw new Error('No active OTP found. Please request a new OTP');
    }

    if (challenge.verifiedAt) {
      throw new Error('This OTP code has already been verified and consumed. Please request a new code.');
    }

    if (new Date() > new Date(challenge.expiresAt)) {
      throw new Error('OTP has expired. Please request a new code');
    }

    if (challenge.attempts >= (challenge.maxAttempts || 3)) {
      throw new Error('Too many incorrect attempts. This OTP has been locked. Please request a new code.');
    }

    const providedHash = this.hashOtp(code, normalizedPhone);
    const expectedHash = challenge.codeHash;

    const isMatch = crypto.timingSafeEqual(
      Buffer.from(providedHash),
      Buffer.from(expectedHash)
    );

    if (!isMatch) {
      await Repository.incrementOtpAttempts(challenge.id);
      const remaining = (challenge.maxAttempts || 3) - (challenge.attempts + 1);
      throw new Error(`Incorrect OTP code. ${remaining > 0 ? `${remaining} attempts remaining.` : 'OTP locked.'}`);
    }

    // Mark OTP verified
    await Repository.markOtpVerified(challenge.id);

    // Find or create user
    let user = await Repository.findUserByMobile(normalizedPhone);
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      user = await Repository.createUser({
        mobile: normalizedPhone,
        fullName: fullName || (requestedRole === 'WORKER' ? 'Job Seeker' : 'Business Owner'),
        role: requestedRole,
      });

      if (requestedRole === 'WORKER') {
        await Repository.saveWorkerProfile({
          userId: user.id,
          preferredEmploymentType: 'PART_TIME',
          profileCompletion: 25,
        });
      } else {
        await Repository.saveBusiness({
          ownerUserId: user.id,
          businessName: `${user.fullName}'s Business`,
          businessType: 'Sole Proprietorship',
          businessCategory: 'Retail Store',
          phone: normalizedPhone,
        });
      }
    }

    // Issue JWT Access Token & Refresh Token
    const accessToken = jwt.sign(
      {
        sub: user.id,
        mobile: user.mobile,
        fullName: user.fullName,
        roles: user.roles,
        activeRole: requestedRole,
      },
      config.jwt.accessSecret,
      { expiresIn: config.jwt.accessExpiry }
    );

    const refreshToken = jwt.sign(
      {
        sub: user.id,
        type: 'REFRESH',
      },
      config.jwt.refreshSecret,
      { expiresIn: config.jwt.refreshExpiry }
    );

    await Repository.logAudit(user.id, 'USER_LOGIN_SUCCESS', 'USER', user.id, { role: requestedRole });

    return {
      user,
      accessToken,
      refreshToken,
      isNewUser,
    };
  }

  static async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload: any = jwt.verify(refreshToken, config.jwt.refreshSecret);
      const user = await Repository.findUserById(payload.sub);
      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      const newAccessToken = jwt.sign(
        {
          sub: user.id,
          mobile: user.mobile,
          fullName: user.fullName,
          roles: user.roles,
          activeRole: user.roles[0],
        },
        config.jwt.accessSecret,
        { expiresIn: config.jwt.accessExpiry }
      );

      const newRefreshToken = jwt.sign(
        {
          sub: user.id,
          type: 'REFRESH',
        },
        config.jwt.refreshSecret,
        { expiresIn: config.jwt.refreshExpiry }
      );

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (err: any) {
      throw new Error('Invalid or expired refresh token');
    }
  }
}
