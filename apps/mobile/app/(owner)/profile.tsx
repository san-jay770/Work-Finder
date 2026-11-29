import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { VerificationBadge } from '../../src/components/VerificationBadge';
import {
  Store,
  MapPin,
  Phone,
  Mail,
  FileCheck2,
  Users,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react-native';

export default function BusinessProfileScreen() {
  const router = useRouter();
  const { currentBusiness } = useAppStore();

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Shop / Business Profile" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Business Branding Card */}
        <View style={styles.profileCard}>
          <View style={styles.storeLogoBox}>
            <Store size={32} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <Text style={styles.bizName}>{currentBusiness?.name || 'Murugan Tea Stall'}</Text>
              <VerificationBadge size="sm" />
            </View>
            <Text style={styles.bizCategory}>
              {currentBusiness?.category} • {currentBusiness?.type}
            </Text>
            <Text style={styles.bizSince}>Registered Employer since Jan 2026</Text>
          </View>
        </View>

        {/* Verification Status Card */}
        <View style={styles.verifiedCard}>
          <View style={styles.verifiedTop}>
            <ShieldCheck size={20} color={Colors.primary} />
            <Text style={styles.verifiedTitle}>Government & License Verified</Text>
          </View>
          <Text style={styles.verifiedDesc}>
            Document Type: {currentBusiness?.verification.documentType || 'FSSAI License'} • Verified & Trusted for Workers
          </Text>
        </View>

        {/* Contact Information */}
        <View style={styles.infoCard}>
          <Text style={styles.cardSectionTitle}>Contact & Location</Text>

          <View style={styles.infoRow}>
            <MapPin size={16} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.infoLabel}>Address</Text>
              <Text style={styles.infoVal}>{currentBusiness?.address}</Text>
              <Text style={styles.infoVal}>
                {currentBusiness?.city}, {currentBusiness?.district} - {currentBusiness?.pincode}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Phone size={16} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.infoLabel}>Primary Mobile</Text>
              <Text style={styles.infoVal}>{currentBusiness?.contactMobile}</Text>
            </View>
          </View>

          {currentBusiness?.contactEmail && (
            <>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Mail size={16} color={Colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoVal}>{currentBusiness?.contactEmail}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* About Description */}
        <View style={styles.infoCard}>
          <Text style={styles.cardSectionTitle}>About Business</Text>
          <Text style={styles.descText}>{currentBusiness?.description}</Text>
        </View>

        {/* Authorized Team Members */}
        <View style={styles.infoCard}>
          <View style={styles.teamHeader}>
            <Users size={18} color={Colors.primary} />
            <Text style={styles.cardSectionTitle}>Authorized Hiring Members</Text>
          </View>
          <View style={styles.memberRow}>
            <View style={styles.memberAvatar}>
              <Text style={styles.memberAvatarText}>A</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.memberName}>Arun Kumar</Text>
              <Text style={styles.memberRole}>Business Owner & Primary Admin</Text>
            </View>
            <Text style={styles.ownerBadge}>Owner</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
  },
  storeLogoBox: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  bizName: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bizCategory: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bizSince: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 2,
  },
  verifiedCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 6,
  },
  verifiedTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedTitle: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  verifiedDesc: {
    fontSize: 11,
    color: Colors.primaryDark,
    opacity: 0.85,
  },
  infoCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  cardSectionTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  infoVal: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textPrimary,
    fontWeight: '500',
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceHover,
    marginVertical: 4,
  },
  descText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  memberAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberAvatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  memberName: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  memberRole: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  ownerBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primaryDark,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
});
