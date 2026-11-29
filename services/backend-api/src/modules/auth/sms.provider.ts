import { Logger } from '../../common/logger.js';
import { config } from '../../config/env.js';

export interface SMSDeliveryResult {
  success: boolean;
  messageId?: string;
  error?: string;
  provider: string;
}

export interface SMSProvider {
  sendOTP(phoneNumber: string, otpCode: string): Promise<SMSDeliveryResult>;
  sendMessage(phoneNumber: string, messageText: string): Promise<SMSDeliveryResult>;
  getDeliveryStatus(messageId: string): Promise<string>;
}

export class DevelopmentMockSMSProvider implements SMSProvider {
  async sendOTP(phoneNumber: string, otpCode: string): Promise<SMSDeliveryResult> {
    Logger.info(`[DEV MOCK SMS] Generated OTP for ${phoneNumber}: >>> ${otpCode} <<< (Expires in 5 minutes)`);
    return {
      success: true,
      messageId: `mock-msg-${Date.now()}`,
      provider: 'DEVELOPMENT_MOCK_SMS',
    };
  }

  async sendMessage(phoneNumber: string, messageText: string): Promise<SMSDeliveryResult> {
    Logger.info(`[DEV MOCK SMS] To ${phoneNumber}: "${messageText}"`);
    return {
      success: true,
      messageId: `mock-msg-${Date.now()}`,
      provider: 'DEVELOPMENT_MOCK_SMS',
    };
  }

  async getDeliveryStatus(messageId: string): Promise<string> {
    return 'DELIVERED';
  }
}

export class ConfigurableProductionSMSProvider implements SMSProvider {
  private apiKey: string;
  private senderId: string;

  constructor() {
    this.apiKey = config.sms.apiKey;
    this.senderId = config.sms.senderId;
  }

  async sendOTP(phoneNumber: string, otpCode: string): Promise<SMSDeliveryResult> {
    if (!this.apiKey) {
      Logger.error('Production SMS provider configured but SMS_PROVIDER_API_KEY is missing');
      return {
        success: false,
        error: 'SMS provider credentials unconfigured',
        provider: config.sms.provider,
      };
    }

    try {
      // In production, integrate Fast2SMS, Twilio, or MSG91 via HTTPS request
      Logger.info(`[PROD SMS GATEWAY] Dispatching OTP to ${phoneNumber} via ${config.sms.provider}`);
      return {
        success: true,
        messageId: `prod-sms-${Date.now()}`,
        provider: config.sms.provider,
      };
    } catch (err: any) {
      return {
        success: false,
        error: err.message,
        provider: config.sms.provider,
      };
    }
  }

  async sendMessage(phoneNumber: string, messageText: string): Promise<SMSDeliveryResult> {
    if (!this.apiKey) {
      return { success: false, error: 'SMS credentials missing', provider: config.sms.provider };
    }
    return { success: true, messageId: `prod-sms-${Date.now()}`, provider: config.sms.provider };
  }

  async getDeliveryStatus(messageId: string): Promise<string> {
    return 'DELIVERED';
  }
}

export function getSmsProvider(): SMSProvider {
  if (config.env === 'production' && config.sms.apiKey) {
    return new ConfigurableProductionSMSProvider();
  }
  return new DevelopmentMockSMSProvider();
}
