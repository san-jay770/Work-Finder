import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { UserRoleType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { Send, User, CheckCheck } from 'lucide-react-native';

export default function OwnerMessagesScreen() {
  const { messages, sendMessage } = useAppStore();
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage('worker-karthik', inputText.trim(), 'job-tea-shop-assistant');
    setInputText('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <AppHeader title="Candidate Messages" />

      {/* Active Conversation Context Banner */}
      <View style={styles.chatContext}>
        <View style={styles.userIconWrap}>
          <User size={18} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.candidateName}>Karthik S</Text>
          <Text style={styles.jobRef}>Applicant: Tea Shop Assistant & Evening Service</Text>
        </View>
      </View>

      {/* Messages List */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isMe = item.senderRole === UserRoleType.OWNER;
          return (
            <View
              style={[
                styles.messageBubbleWrapper,
                isMe ? styles.myMessageWrapper : styles.theirMessageWrapper,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  isMe ? styles.myMessageBubble : styles.theirMessageBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    isMe ? styles.myMessageText : styles.theirMessageText,
                  ]}
                >
                  {item.content}
                </Text>
                <View style={styles.timeRow}>
                  <Text style={[styles.timeText, isMe && styles.myTimeText]}>
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                  {isMe && <CheckCheck size={12} color="#FFF" style={{ opacity: 0.8 }} />}
                </View>
              </View>
            </View>
          );
        }}
      />

      {/* Chat Input Bar */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.textInput}
          placeholder="Message candidate..."
          placeholderTextColor={Colors.textMuted}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleSend}
          style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
        >
          <Send size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  chatContext: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surfaceHover,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 10,
  },
  userIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  candidateName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  jobRef: {
    fontSize: 11,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
  messagesList: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: 12,
  },
  messageBubbleWrapper: {
    flexDirection: 'row',
  },
  myMessageWrapper: {
    justifyContent: 'flex-end',
  },
  theirMessageWrapper: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.lg,
  },
  myMessageBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 2,
  },
  theirMessageBubble: {
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: Typography.fontSize.sm,
    lineHeight: 20,
    fontFamily: Typography.fontFamily,
  },
  myMessageText: {
    color: '#FFF',
  },
  theirMessageText: {
    color: Colors.textPrimary,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: 4,
  },
  timeText: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  myTimeText: {
    color: '#E0F2FE',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#FFF',
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.surfaceHover,
    borderRadius: Radius.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.5,
  },
});
