import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import {
  Briefcase,
  Users,
  PauseCircle,
  PlayCircle,
  Copy,
  PlusCircle,
  Clock,
  MoreVertical,
} from 'lucide-react-native';

export default function MyJobsScreen() {
  const router = useRouter();
  const { jobs, updateJobStatus, createJob } = useAppStore();
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'PAUSED' | 'CLOSED'>('ALL');

  const filteredJobs = jobs.filter((j) => (filter === 'ALL' ? true : j.status === filter));

  const handleTogglePause = (jobId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    updateJobStatus(jobId, newStatus);
    Alert.alert('Status Updated', `Job marked as ${newStatus}.`);
  };

  const handleDuplicate = (job: any) => {
    createJob({
      ...job,
      id: undefined,
      title: `${job.title} (Copy)`,
      postedAt: new Date().toISOString(),
      applicantCount: 0,
    });
    Alert.alert('Job Duplicated', 'A duplicate vacancy has been added to your jobs list.');
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Manage Postings"
        rightAction={
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => router.push('/(owner)/post-job')}
          >
            <PlusCircle size={20} color={Colors.primary} />
          </TouchableOpacity>
        }
      />

      {/* Filter Tabs */}
      <View style={styles.tabRow}>
        {['ALL', 'ACTIVE', 'PAUSED', 'CLOSED'].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setFilter(tab as any)}
            style={[styles.tab, filter === tab && styles.tabActive]}
          >
            <Text style={[styles.tabText, filter === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isActive = item.status === 'ACTIVE';
          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.meta}>
                    {item.employmentType.replace('_', ' ')} • {item.city} • ₹{item.salaryMin}{' '}
                    {item.payFrequency === 'DAILY' ? '/ day' : 'CTC'}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusPill,
                    isActive ? styles.activePill : styles.pausedPill,
                  ]}
                >
                  <Text style={[styles.statusText, isActive ? styles.activeText : styles.pausedText]}>
                    {item.status}
                  </Text>
                </View>
              </View>

              <View style={styles.metricsRow}>
                <View style={styles.metricItem}>
                  <Users size={14} color={Colors.textSecondary} />
                  <Text style={styles.metricText}>{item.applicantCount || 0} Candidates</Text>
                </View>

                <View style={styles.metricItem}>
                  <Clock size={14} color={Colors.textSecondary} />
                  <Text style={styles.metricText}>{item.workTiming}</Text>
                </View>
              </View>

              {/* Action Buttons Row */}
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => handleTogglePause(item.id, item.status)}
                >
                  {isActive ? (
                    <>
                      <PauseCircle size={15} color={Colors.textSecondary} />
                      <Text style={styles.actionBtnText}>Pause</Text>
                    </>
                  ) : (
                    <>
                      <PlayCircle size={15} color={Colors.primary} />
                      <Text style={[styles.actionBtnText, { color: Colors.primary }]}>Activate</Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => handleDuplicate(item)}
                >
                  <Copy size={15} color={Colors.textSecondary} />
                  <Text style={styles.actionBtnText}>Duplicate</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.viewApplicantsBtn}
                  onPress={() => router.push('/(owner)/applicants')}
                >
                  <Text style={styles.viewApplicantsText}>View Applicants</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Briefcase size={36} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No jobs in this category</Text>
            <Text style={styles.emptySubtitle}>
              Tap the "+" button to post a quick vacancy for your tea shop, store, or office.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  addBtn: {
    padding: 6,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
  },
  tabActive: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  title: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  meta: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  activePill: {
    backgroundColor: Colors.primaryLight,
  },
  pausedPill: {
    backgroundColor: Colors.surfaceHover,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  activeText: {
    color: Colors.primaryDark,
  },
  pausedText: {
    color: Colors.textSecondary,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 16,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.surfaceHover,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surfaceHover,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  viewApplicantsBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
  },
  viewApplicantsText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.huge,
    paddingHorizontal: Spacing.xl,
    gap: 8,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
