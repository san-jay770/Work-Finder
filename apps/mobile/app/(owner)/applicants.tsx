import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { ApplicationStatus } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import {
  Users,
  Sparkles,
  CheckCircle2,
  XCircle,
  Calendar,
  MessageSquare,
  ChevronRight,
  GraduationCap,
} from 'lucide-react-native';

export default function ApplicantsManagementScreen() {
  const router = useRouter();
  const { applications, updateApplicationStatus, scheduleInterview } = useAppStore();

  const handleShortlist = (appId: string, name: string) => {
    updateApplicationStatus(appId, ApplicationStatus.SHORTLISTED, 'Candidate shortlisted by employer');
    Alert.alert('Candidate Shortlisted', `${name} has been moved to your shortlist.`);
  };

  const handleReject = (appId: string, name: string) => {
    updateApplicationStatus(appId, ApplicationStatus.REJECTED, 'Candidate not selected at this time');
    Alert.alert('Status Updated', `${name}'s application updated.`);
  };

  const handleInvite = (app: any) => {
    scheduleInterview({
      applicationId: app.id,
      jobId: app.jobId,
      workerId: app.workerId,
      businessId: app.businessId,
      title: `Interview Discussion - ${app.jobTitle}`,
      scheduledAt: new Date(Date.now() + 86400000).toISOString(),
      mode: 'IN_PERSON',
      locationOrMeetingLink: 'Shop Premises, Rasipuram',
      notes: 'Please bring ID verification.',
    });
    Alert.alert('Interview Sent', `Invitation sent to ${app.workerName} for tomorrow.`);
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Candidate Applicants" />

      <FlatList
        data={applications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isShortlisted = item.status === ApplicationStatus.SHORTLISTED;
          const isInterview = item.status === ApplicationStatus.INTERVIEW;

          return (
            <View style={styles.card}>
              {/* Header: Candidate Info & AI Match Score */}
              <View style={styles.cardHeader}>
                <View style={styles.avatarWrap}>
                  <Text style={styles.avatarText}>{(item.workerName || 'C')[0]}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.candidateName}>{item.workerName || 'Karthik S'}</Text>
                  <Text style={styles.roleSub}>Applied for: {item.jobTitle}</Text>
                </View>

                {item.matchScore && (
                  <View style={styles.matchBadge}>
                    <Sparkles size={12} color="#92400E" />
                    <Text style={styles.matchScoreText}>{item.matchScore}% Match</Text>
                  </View>
                )}
              </View>

              {/* Cover Note from Candidate */}
              {item.coverNote && (
                <View style={styles.coverNoteBox}>
                  <Text style={styles.coverNoteLabel}>Candidate Note:</Text>
                  <Text style={styles.coverNoteText}>"{item.coverNote}"</Text>
                </View>
              )}

              {/* Skills Tags */}
              <View style={styles.skillsRow}>
                {(item.workerSkills || ['Customer Greeting', 'Counter Service']).map((sk) => (
                  <View key={sk} style={styles.skillPill}>
                    <Text style={styles.skillText}>{sk}</Text>
                  </View>
                ))}
              </View>

              {/* Status and Action Buttons */}
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.msgBtn}
                  onPress={() => router.push('/(owner)/messages')}
                >
                  <MessageSquare size={14} color={Colors.primary} />
                  <Text style={styles.msgBtnText}>Message</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={() => handleReject(item.id, item.workerName || 'Candidate')}
                >
                  <XCircle size={14} color={Colors.danger} />
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>

                {!isShortlisted && !isInterview ? (
                  <TouchableOpacity
                    style={styles.shortlistBtn}
                    onPress={() => handleShortlist(item.id, item.workerName || 'Candidate')}
                  >
                    <CheckCircle2 size={14} color="#FFF" />
                    <Text style={styles.shortlistBtnText}>Shortlist</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.interviewBtn}
                    onPress={() => handleInvite(item)}
                  >
                    <Calendar size={14} color="#FFF" />
                    <Text style={styles.interviewBtnText}>Schedule Meeting</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Users size={36} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No candidates yet</Text>
            <Text style={styles.emptySubtitle}>
              Candidates who discover and apply for your job openings will be listed here with AI match evaluations.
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
    gap: Spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  candidateName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  roleSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  matchScoreText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  coverNoteBox: {
    backgroundColor: Colors.surfaceHover,
    padding: 10,
    borderRadius: Radius.md,
    gap: 2,
  },
  coverNoteLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  coverNoteText: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontStyle: 'italic',
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingVertical: 2,
  },
  skillPill: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  skillText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceHover,
    paddingTop: Spacing.sm,
  },
  msgBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryLight,
  },
  msgBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  rejectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    backgroundColor: '#FEE2E2',
  },
  rejectBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.danger,
  },
  shortlistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primary,
  },
  shortlistBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
  },
  interviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    backgroundColor: '#D97706',
  },
  interviewBtnText: {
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
