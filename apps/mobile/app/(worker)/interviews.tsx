import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { InterviewStatus } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import { Calendar, Clock, MapPin, Check, X, Building } from 'lucide-react-native';

export default function WorkerInterviewsScreen() {
  const { interviews, respondToInterview } = useAppStore();

  const handleResponse = (interviewId: string, status: InterviewStatus) => {
    respondToInterview(interviewId, status);
    Alert.alert(
      status === InterviewStatus.ACCEPTED ? 'Interview Confirmed' : 'Interview Declined',
      status === InterviewStatus.ACCEPTED
        ? 'The employer has been notified that you will attend. Best of luck!'
        : 'The invitation has been updated.'
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Interviews & Meetings" />

      <FlatList
        data={interviews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isPending = item.status === InterviewStatus.SCHEDULED;
          const isAccepted = item.status === InterviewStatus.ACCEPTED;
          const isDeclined = item.status === InterviewStatus.DECLINED;

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.metaMode}>{item.mode.replace('_', ' ')}</Text>
                </View>

                <View
                  style={[
                    styles.statusPill,
                    isAccepted && styles.acceptedPill,
                    isDeclined && styles.declinedPill,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isAccepted && styles.acceptedText,
                      isDeclined && styles.declinedText,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              <View style={styles.detailsBox}>
                <View style={styles.detailRow}>
                  <Calendar size={15} color={Colors.primary} />
                  <Text style={styles.detailText}>
                    {new Date(item.scheduledAt).toLocaleDateString(undefined, {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Clock size={15} color={Colors.primary} />
                  <Text style={styles.detailText}>
                    {new Date(item.scheduledAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <MapPin size={15} color={Colors.primary} />
                  <Text style={styles.detailText}>{item.locationOrMeetingLink}</Text>
                </View>
              </View>

              {item.notes && (
                <View style={styles.notesBox}>
                  <Text style={styles.notesLabel}>Employer Instructions:</Text>
                  <Text style={styles.notesText}>{item.notes}</Text>
                </View>
              )}

              {/* Action Buttons if Scheduled */}
              {isPending && (
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={styles.declineBtn}
                    onPress={() => handleResponse(item.id, InterviewStatus.DECLINED)}
                  >
                    <X size={16} color={Colors.danger} />
                    <Text style={styles.declineText}>Decline</Text>
                  </TouchableOpacity>

                  <AppButton
                    title="Accept Invitation"
                    size="sm"
                    icon={<Check size={16} color="#FFF" />}
                    onPress={() => handleResponse(item.id, InterviewStatus.ACCEPTED)}
                  />
                </View>
              )}
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Calendar size={36} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No scheduled interviews</Text>
            <Text style={styles.emptySubtitle}>
              When employers shortlist your application, interview invitations and walk-in meeting dates will appear here.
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
  },
  title: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  metaMode: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  statusPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  acceptedPill: {
    backgroundColor: Colors.primaryLight,
  },
  declinedPill: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  acceptedText: {
    color: Colors.primaryDark,
  },
  declinedText: {
    color: Colors.danger,
  },
  detailsBox: {
    backgroundColor: Colors.surfaceHover,
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  notesBox: {
    gap: 4,
  },
  notesLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  notesText: {
    fontSize: 12,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceHover,
    paddingTop: Spacing.sm,
  },
  declineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  declineText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.danger,
    fontWeight: '600',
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
