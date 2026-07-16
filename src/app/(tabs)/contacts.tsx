import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, SectionList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Container from '@/components/common/Container';
import { Heading3 } from '@/components/Typography';
import SearchField from '@/components/common/SearchField';
import { contacts, type Contact } from '@/data/mock';
import { cn } from '@/lib/utils';

const INDEX_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('');

function ContactRow({ contact, onPress }: { contact: Contact; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={contact.name}
      onPress={onPress}
      className="active:bg-surface-grouped">
      <Container className="flex-row items-center gap-3 py-2">
        <Avatar
          name={contact.name}
          photo={contact.photo}
          tint={contact.tint}
          size="md"
          online={contact.online}
        />
        <View className="min-h-[52px] flex-1 justify-center gap-0.5">
          <Text className="font-inter-semibold text-[16px] text-label" numberOfLines={1}>
            {contact.name}
          </Text>
          <Text className="font-inter text-[13px] text-label-secondary" numberOfLines={1}>
            {contact.email}
          </Text>
        </View>
      </Container>
    </Pressable>
  );
}

export default function Contacts() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const listRef = useRef<SectionList<Contact>>(null);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (c: Contact) =>
      !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);

    const found = contacts.filter(match);
    const favorites = found.filter((c) => c.favorite);
    const rest = found.filter((c) => !c.favorite);

    const byLetter = new Map<string, Contact[]>();
    for (const c of [...rest].sort((a, b) => a.name.localeCompare(b.name))) {
      const letter = /[A-Z]/i.test(c.name[0]) ? c.name[0].toUpperCase() : '#';
      const bucket = byLetter.get(letter) ?? [];
      bucket.push(c);
      byLetter.set(letter, bucket);
    }

    return [
      ...(favorites.length ? [{ title: 'Favorites', data: favorites, indexed: false }] : []),
      ...[...byLetter.entries()].map(([title, data]) => ({ title, data, indexed: true })),
    ];
  }, [query]);

  const available = useMemo(
    () => new Set(sections.filter((s) => s.indexed).map((s) => s.title)),
    [sections]
  );

  const jumpTo = (letter: string) => {
    const i = sections.findIndex((s) => s.indexed && s.title === letter);
    if (i >= 0) listRef.current?.scrollToLocation({ sectionIndex: i, itemIndex: 0, animated: true });
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <Container className="h-11 flex-row items-center gap-4">
        <Pressable accessibilityRole="button" accessibilityLabel="Menu" hitSlop={10} className="active:opacity-50">
          <Ionicons name="menu" size={22} color="#1D1D1F" />
        </Pressable>
        <Heading3 className="flex-1">Contacts</Heading3>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add contact"
          hitSlop={10}
          onPress={() => router.push('/add-contact')}
          className="active:opacity-50">
          <Ionicons name="add" size={26} color="#1D1D1F" />
        </Pressable>
      </Container>

      <Container className="pb-1 pt-3">
        <SearchField placeholder="Search contacts" value={query} onChangeText={setQuery} />
      </Container>

      <View className="flex-1 flex-row">
        <SectionList
          ref={listRef}
          className="flex-1"
          sections={sections}
          keyExtractor={(c) => c.id}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
          contentContainerClassName="pb-4"
          onScrollToIndexFailed={() => {}}
          renderSectionHeader={({ section }) => (
            <Container className="pb-1 pt-4">
              <Text className="font-inter-semibold text-[13px] text-label-secondary">
                {section.title}
              </Text>
            </Container>
          )}
          renderItem={({ item }) => (
            <ContactRow contact={item} onPress={() => router.push(`/chat/${item.id}`)} />
          )}
        />

        {/* A–Z index rail */}
        <View className="w-6 items-center justify-center gap-px py-2">
          {INDEX_LETTERS.map((letter) => {
            const enabled = available.has(letter);
            return (
              <Pressable
                key={letter}
                accessibilityRole="button"
                accessibilityLabel={`Jump to ${letter}`}
                disabled={!enabled}
                hitSlop={2}
                onPress={() => jumpTo(letter)}>
                <Text
                  className={cn(
                    'text-[9px]',
                    enabled ? 'font-inter-semibold text-accent' : 'font-inter text-label-secondary/40'
                  )}>
                  {letter}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}
