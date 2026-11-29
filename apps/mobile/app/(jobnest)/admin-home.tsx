import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Users,
  Briefcase,
  Store,
  UserCheck,
  Plus,
  ChevronRight,
  LayoutDashboard,
  FileText,
  Settings,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestLogo } from '../../src/jobnest/JobNestLogo';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';

export default function AdminHomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'jobs' | 'reports' | 'settings'>('dashboard');

  const stats = [
    {
      id: '1',
      title: 'Total Users',
      value: '1,248',
      trend: '+12%',
      isPositive: true,
      icon: Users,
      iconColor: '#2563EB',
      bgColor: '#EFF6FF',
    },
    {
      id: '2',
      title: 'Job Posts',
      value: '342',
      trend: '+8%',
      isPositive: true,
      icon: Briefcase,
      iconColor: '#D97706',
      bgColor: '#FFFBEB',
    },
    {
      id: '3',
      title: 'Employers',
      value: '186',
      trend: '+15%',
      isPositive: true,
      icon: Store,
      iconColor: JobNestColors.primary,
      bgColor: JobNestColors.paleGreen,
    },
    {
      id: '4',
      title: 'Candidates',
      value: '1,062',
      trend: '+10%',
      isPositive: true,
      icon: UserCheck,
      iconColor: '#4F46E5',
      bgColor: '#EEF2FF',
    },
  ];

  const recentActivity = [
    {
      id: '1',
      title: 'New Employer Registration',
      subtitle: 'ABC Retail Store · 2h ago',
      icon: Store,
      iconBg: '#E7F6EE',
      iconColor: JobNestColors.primary,
    },
    {
      id: '2',
      title: 'Job Post Reported',
      subtitle: 'Fake job listing · 3h ago',
      icon: AlertTriangle,
      iconBg: '#FEE2E2',
      iconColor: '#DC2626',
    },
    {
      id: '3',
      title: 'User Complaint',
      subtitle: 'Resolved · 5h ago',
      icon: CheckCircle2,
      iconBg: '#EFF6FF',
      iconColor: '#2563EB',
    },
    {
      id: '4',
      title: 'Business Verification',
      subtitle: 'TechNova Solutions · 6h ago',
      icon: ShieldCheck,
      iconBg: '#EEF2FF',
      iconColor: '#4F46E5',
    },
  ];

  return (
    <JobNestContainer disableHorizontalPadding>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <View style={styles.logoWrap}>
          <JobNestLogo size="sm" />
          <View style={styles.adminTag}>
            <Text style={styles.adminTagText}>ADMIN</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
            <Bell size={18} color={JobNestColors.primaryText} />
            <View style={styles.bellBadge} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
            <Plus size={18} color={JobNestColors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Title and Subtitle */}
        <View style={styles.titleSection}>
          <Text style={styles.dashboardTitle}>Admin Dashboard</Text>
          <Text style={styles.dashboardSubtitle}>
            Manage platform, users and content.
          </Text>
        </View>

        {/* 2x2 Stats Grid with Pastel Backgrounds */}
        <View style={styles.statsGrid}>
          {stats.map((s) => {
            const IconComp = s.icon;
            return (
              <View key={s.id} style={[styles.statCard, { backgroundColor: s.bgColor }]}>
                <View style={styles.statHeader}>
                  <View style={styles.statIconBadge}>
                    <IconComp size={16} color={s.iconColor} />
                  </View>
                  <Text numberOfLines={1} style={[styles.statLabel, { color: s.iconColor }]}>
                    {s.title}
                  </Text>
                </View>
                <Text style={styles.statValue}>{s.value}</Text>
                <View style={styles.statTrendRow}>
                  {s.isPositive ? (
                    <ArrowUpRight size={13} color={JobNestColors.primary} />
                  ) : (
                    <ArrowDownRight size={13} color="#DC2626" />
                  )}
                  <Text
                    style={[
                      styles.statTrendText,
                      { color: s.isPositive ? JobNestColors.primary : '#DC2626' },
                    ]}
                  >
                    {s.trend}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Recent Activity Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAllText}>View All →</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity List */}
        <View style={styles.activityList}>
          {recentActivity.map((item) => {
            const ItemIcon = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.activityCard}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.activityIconCircle,
                    { backgroundColor: item.iconBg },
                  ]}
                >
                  <ItemIcon size={18} color={item.iconColor} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activitySubtitle}>{item.subtitle}</Text>
                </View>
                <ChevronRight size={18} color={JobNestColors.secondaryText} />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* 5 Bottom Navigation Tabs (Height 64px) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('dashboard')}
        >
          <View
            style={[
              styles.activeTabIndicator,
              activeTab === 'dashboard' && styles.activeTabCircle,
            ]}
          >
            <LayoutDashboard
              size={18}
              color={activeTab === 'dashboard' ? JobNestColors.white : JobNestColors.secondaryText}
            />
          </View>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'dashboard' && styles.tabLabelActive,
            ]}
          >
            Dashboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('users')}
        >
          <Users
            size={18}
            color={activeTab === 'users' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'users' && styles.tabLabelActive,
            ]}
          >
            Users
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('jobs')}
        >
          <Briefcase
            size={18}
            color={activeTab === 'jobs' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'jobs' && styles.tabLabelActive,
            ]}
          >
            Jobs
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('reports')}
        >
          <FileText
            size={18}
            color={activeTab === 'reports' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'reports' && styles.tabLabelActive,
            ]}
          >
            Reports
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setActiveTab('settings')}
        >
          <Settings
            size={18}
            color={activeTab === 'settings' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'settings' && styles.tabLabelActive,
            ]}
          >
            Settings
          </Text>
        </TouchableOpacity>
      </View>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: JobNestColors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  logoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  adminTag: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  adminTagText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#1D4ED8',
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: JobNestColors.primary,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: JobNestColors.paleGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  titleSection: {
    marginBottom: 16,
  },
  dashboardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  dashboardSubtitle: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
    marginTop: 3,
    fontFamily: JobNestTypography.fontFamily,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 22,
  },
  statCard: {
    width: '48%',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  statIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 7,
    backgroundColor: JobNestColors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: JobNestTypography.fontFamily,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  statTrendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 4,
  },
  statTrendText: {
    fontSize: 11,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: JobNestColors.primary,
    fontFamily: JobNestTypography.fontFamily,
  },
  activityList: {
    gap: 10,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: JobNestColors.white,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: JobNestColors.cardBorder,
  },
  activityIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  activitySubtitle: {
    fontSize: 11.5,
    color: JobNestColors.secondaryText,
    marginTop: 2,
    fontFamily: JobNestTypography.fontFamily,
  },
  bottomNav: {
    height: 64,
    flexDirection: 'row',
    backgroundColor: JobNestColors.white,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  activeTabIndicator: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabCircle: {
    backgroundColor: JobNestColors.primary,
    borderRadius: 14,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: JobNestColors.secondaryText,
    marginTop: 3,
    fontFamily: JobNestTypography.fontFamily,
  },
  tabLabelActive: {
    color: JobNestColors.primary,
    fontWeight: '700',
  },
});
