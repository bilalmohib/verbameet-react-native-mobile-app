import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, SectionList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Container from '@/components/common/Container';
import { Heading2 } from '@/components/Typography';
import SearchField from '@/components/common/SearchField';
import { threads, type Thread } from '@/data/mock';

const PREVIEW_GLYPH = { voice: 'mic-outline', file: 'document-outline' } as const;

function ThreadRow({ thread, onPress }: { thread: Thread; onPress: () => void }) {
  const glyph = thread.kind && thread.kind !== 'text' ? PREVIEW_GLYPH[thread.kind] : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${thread.title}. ${thread.preview}`}
      onPress={onPress}
      className="active:bg-surface-grouped">
      <Container className="flex-row items-center gap-3 py-2.5">
        <Avatar
          name={thread.title}
          photo={thread.photo}
          tint={thread.tint}
          size="md"
          online={thread.online}
        />

        <View className="min-h-[52px] flex-1 flex-row items-center gap-3">
          <View className="flex-1 gap-0.5">
            <Text className="font-inter-semibold text-[16px] text-label" numberOfLines={1}>
              {thread.title}
            </Text>
            <View className="flex-row items-center gap-1">
              {glyph ? <Ionicons name={glyph} size={13} color="#6E6E73" /> : null}
              <Text className="flex-1 font-inter text-[14px] text-label-secondary" numberOfLines={1}>
                {thread.preview}
              </Text>
            </View>
          </View>

          <View className="items-end gap-1.5">
            <Text className="font-inter text-[12px] text-label-secondary">{thread.time}</Text>
            {thread.unread > 0 ? (
              <View className="h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5">
                <Text className="font-inter-semibold text-[11px] text-accent-foreground">
                  {thread.unread}
                </Text>
              </View>
            ) : (
              <View className="h-5" />
            )}
          </View>
        </View>
      </Container>
    </Pressable>
  );
}

export default function Chats() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (t: Thread) =>
      !q || t.title.toLowerCase().includes(q) || t.preview.toLowerCase().includes(q);

    const pinned = threads.filter((t) => t.pinned && match(t));
    const recent = threads.filter((t) => !t.pinned && match(t));

    return [
      { title: 'Pinned', data: pinned },
      { title: 'Recent', data: recent },
    ].filter((s) => s.data.length > 0);
  }, [query]);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <Container className="h-11 flex-row items-center justify-between">
        <Heading2>Chats</Heading2>
        <View className="flex-row items-center gap-5">
          <Pressable accessibilityRole="button" accessibilityLabel="Search" hitSlop={10} className="active:opacity-50">
            <Ionicons name="search" size={21} color="#1D1D1F" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="New chat"
            hitSlop={10}
            onPress={() => router.push('/add-contact')}
            className="active:opacity-50">
            <Ionicons name="create-outline" size={21} color="#1D1D1F" />
          </Pressable>
        </View>
      </Container>

      <Container className="pb-1 pt-3">
        <SearchField placeholder="Search chats" value={query} onChangeText={setQuery} />
      </Container>

      <SectionList
        sections={sections}
        keyExtractor={(t) => t.id}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerClassName="pb-4"
        renderSectionHeader={({ section }) => (
          <Container className="pb-1 pt-4">
            <Text className="font-inter-semibold text-[13px] text-label">{section.title}</Text>
          </Container>
        )}
        renderItem={({ item }) => (
          <ThreadRow thread={item} onPress={() => router.push(`/chat/${item.id}`)} />
        )}
      />
    </SafeAreaView>
  );
}
