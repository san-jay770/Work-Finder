import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { ApplicationStatus, Application } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import {
  CheckCircle2,
  Clock,
  Eye,
  Calendar,
  XCircle,
  Building,
  ChevronRight,
  MessageSquare,
} from 'lucide-react-native';

const STATUS_FILTERS = [
  'ALL',
  ApplicationStatus.APPLIED,
  ApplicationStatus.VIEWED,
  ApplicationStatus.SHORTLISTED,
  ApplicationStatus.INTERVIEW,
  ApplicationStatus.SELECTED,
  ApplicationStatus.REJECTED,
];

export default function ApplicationsScreen() {
  const router = useRouter();
  const { applications, interviews } = useAppStore();
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filteredApps = applications.filter((app) => {
    if (selectedFilter === 'ALL') return true;
    return app.status === selectedFilter;
  });

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.SHORTLISTED:
        return { label: 'Shortlisted', bg: '#DCFCE7', text: Colors.primaryDark };
      case ApplicationStatus.INTERVIEW:
        return { label: 'Interview Scheduled', bg: '#FEF3C7', text: '#92400E' };
      case ApplicationStatus.SELECTED:
        return { label: 'Hired / Selected', bg: '#D1FAE5', text: '#065F46' };
      case ApplicationStatus.REJECTED:
        return { label: 'Not Selected', bg: '#FEE2E2', text: '#991B1B' };
      case ApplicationStatus.VIEWED:
        return { label: 'Viewed by Employer', bg: '#E0F2FE', text: '#075985' };
      case ApplicationStatus.APPLIED:
      default:
        return { label: 'Submitted', bg: Colors.surfaceHover, text: Colors.textSecondary };
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="My Applications" />

      {/* Filter Tabs Horizontal Scroll */}
      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {STATUS_FILTERS.map((f) => {
            const isActive = selectedFilter === f;
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setSelectedFilter(f)}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {f.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredApps}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const badge = getStatusBadge(item.status);
          const hasInterview = interviews.some((i) => i.applicationId === item.id);

          return (
            <View style={styles.appCard}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.companyName}>{item.companyName}</Text>
                  <Text style={styles.jobTitle}>{item.jobTitle}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.statusText, { color: badge.text }]}>{badge.label}</Text>
                </View>
              </View>

              <Text style={styles.appliedDate}>
                Applied on {new Date(item.appliedAt).toLocaleDateString()}
              </Text>

              {/* Status Timeline Progress */}
              <View style={styles.timelineSection}>
                <Text style={styles.timelineTitle}>Application Event History</Text>
                {item.events.map((ev, idx) => (
                  <View key={ev.id || idx} style={styles.eventRow}>
                    <View style={styles.eventDot} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.eventStatus}>{ev.status}</Text>
                      {ev.note && <Text style={styles.eventNote}>{ev.note}</Text>}
                    </View>
                    <Text style={styles.eventTime}>
                      {new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Actions Row */}
              <View style={styles.actionRow}>
                {hasInterview && (
                  <TouchableOpacity
                    style={styles.interviewActionBtn}
                    onPress={() => router.push('/(worker)/interviews')}
                  >
                    <Calendar size={14} color="#92400E" />
                    <Text style={styles.interviewActionText}>View Interview Details</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={styles.msgBtn}
                  onPress={() => router.push('/(worker)/messages')}
                >
                  <MessageSquare size={14} color={Colors.primary} />
                  <Text style={styles.msgBtnText}>Message Employer</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No applications under "{selectedFilter}"</Text>
            <Text style={styles.emptySubtitle}>
              When you apply for vacancies at tea shops, supermarkets, or tech firms, track their real-time interview invitations here.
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
  filterBar: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: Spacing.sm,
    backgroundColor: '#FFFFFF',
  },
  filterScroll: {
    paddingHorizontal: Spacing.lg,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
  },
  filterChipActive: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  filterText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  appCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  companyName: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  appliedDate: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  timelineSection: {
    backgroundColor: Colors.surfaceHover,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginVertical: Spacing.xs,
    gap: 8,
  },
  timelineTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  eventDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 5,
  },
  eventStatus: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  eventNote: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  eventTime: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingTop: Spacing.xs,
  },
  interviewActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  interviewActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  msgBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  msgBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.huge,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
