import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Container from '@/components/common/Container';
import { getContact, messages as seed, threads, type Message } from '@/data/mock';
import { cn } from '@/lib/utils';

function EncryptionNotice() {
  return (
    <View className="mb-4 flex-row gap-2 self-center rounded-card bg-[#FDF4E3] px-3.5 py-3">
      <Ionicons name="lock-closed" size={13} color="#8A6D3B" />
      <Text className="max-w-[230px] font-inter text-[12px] leading-[18px] text-[#6B5636]">
        Messages and calls are end-to-end encrypted. No one outside this chat, not even VerbaMeet,
        can read or listen to them.
      </Text>
    </View>
  );
}

function Bubble({ message }: { message: Message }) {
  const mine = message.mine;

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      className={cn('mb-3 max-w-[76%] flex-row items-end gap-1.5', mine ? 'self-end' : 'self-start')}>
      <View
        className={cn('rounded-card px-3 py-2', mine ? 'bg-accent' : 'bg-surface-grouped')}>
        <Text
          className={cn(
            'font-inter text-[15px] leading-[21px]',
            mine ? 'text-accent-foreground' : 'text-label'
          )}>
          {message.text}
        </Text>

        {/* Timestamp sits inside the bubble, trailing the text. */}
        <View className="mt-1 flex-row items-center justify-end gap-1">
          <Text
            className={cn(
              'font-inter text-[10px]',
              mine ? 'text-accent-foreground/70' : 'text-label-secondary'
            )}>
            {message.time}
          </Text>
          {mine ? (
            <Ionicons
              name={message.read ? 'checkmark-done' : 'checkmark'}
              size={12}
              color="rgba(255,255,255,0.8)"
            />
          ) : null}
        </View>
      </View>

      {message.reaction ? <Text className="mb-1 text-[15px]">{message.reaction}</Text> : null}
    </Animated.View>
  );
}

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const thread = threads.find((t) => t.id === id);
  const contact = getContact(thread?.contactId ?? id);
  const title = thread?.title ?? contact.name;
  const photo = thread?.photo ?? contact.photo;
  const tint = thread?.tint ?? contact.tint;
  const online = thread?.online ?? contact.online;

  const [items, setItems] = useState<Message[]>(seed);
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        text,
        mine: true,
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      },
    ]);
    setDraft('');
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <Container className="h-14 flex-row items-center gap-2.5 border-b border-separator/60">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={() => router.back()}
          className="active:opacity-50">
          <Ionicons name="arrow-back" size={22} color="#1D1D1F" />
        </Pressable>

        <Avatar name={title} photo={photo} tint={tint} size="sm" online={online} />

        <View className="flex-1">
          <Text className="font-inter-semibold text-[15px] text-label" numberOfLines={1}>
            {title}
          </Text>
          {online ? <Text className="font-inter text-[11px] text-label-secondary">Online</Text> : null}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start video call"
          hitSlop={8}
          onPress={() => router.push('/meeting/lobby')}
          className="px-1.5 active:opacity-50">
          <Ionicons name="videocam-outline" size={22} color="#1D1D1F" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start voice call"
          hitSlop={8}
          onPress={() => router.push('/meeting/lobby')}
          className="px-1.5 active:opacity-50">
          <Ionicons name="call-outline" size={20} color="#1D1D1F" />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="More options" hitSlop={8} className="pl-1.5 active:opacity-50">
          <Ionicons name="ellipsis-vertical" size={18} color="#1D1D1F" />
        </Pressable>
      </Container>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={8}>
        <FlatList
          ref={listRef}
          data={items}
          keyExtractor={(m) => m.id}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="px-5 py-4"
          ListHeaderComponent={<EncryptionNotice />}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => <Bubble message={item} />}
        />

        <Container className="flex-row items-center gap-2 py-2.5">
          <View className="h-11 flex-1 flex-row items-center gap-3 rounded-full border border-separator/70 px-4">
            <TextInput
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={send}
              returnKeyType="send"
              placeholder="Type a message..."
              placeholderTextColor="#6E6E73"
              className="h-full flex-1 font-inter text-[15px] text-label"
            />
            <Pressable accessibilityRole="button" accessibilityLabel="Attach file" hitSlop={8} className="active:opacity-50">
              <Ionicons name="attach" size={19} color="#6E6E73" />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Send photo" hitSlop={8} className="active:opacity-50">
              <Ionicons name="camera-outline" size={19} color="#6E6E73" />
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={draft.trim() ? 'Send message' : 'Record voice message'}
            onPress={send}
            hitSlop={6}
            className="h-11 w-11 items-center justify-center active:opacity-50">
            <Ionicons name={draft.trim() ? 'arrow-up-circle' : 'mic'} size={draft.trim() ? 30 : 22} color="#007AFF" />
          </Pressable>
        </Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
