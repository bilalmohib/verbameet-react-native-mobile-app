import { ScrollView, Text } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import Toggle from '@/components/common/Toggle';

const secondary = (value: string) => (
  <Text className="font-inter text-[15px] text-label-secondary">{value}</Text>
);

export default function NotificationsSettings() {
  const [messages, setMessages] = useState(true);
  const [preview, setPreview] = useState(true);
  const [calls, setCalls] = useState(true);
  const [reactions, setReactions] = useState(false);
  const [inApp, setInApp] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Notifications" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Messages</SectionLabel>
        <Row
          title="Message notifications"
          right={<Toggle value={messages} onChange={setMessages} accessibilityLabel="Message notifications" />}
        />
        <Row
          title="Show preview"
          subtitle="Display message text on the lock screen"
          right={<Toggle value={preview} onChange={setPreview} accessibilityLabel="Show preview" />}
        />
        <Row title="Sound" right={secondary('Note')} chevron last onPress={() => {}} />

        <SectionLabel>Calls</SectionLabel>
        <Row
          title="Call notifications"
          right={<Toggle value={calls} onChange={setCalls} accessibilityLabel="Call notifications" />}
        />
        <Row title="Ringtone" right={secondary('Default')} chevron last onPress={() => {}} />

        <SectionLabel>Other</SectionLabel>
        <Row
          title="Reactions"
          right={<Toggle value={reactions} onChange={setReactions} accessibilityLabel="Reactions" />}
        />
        <Row
          title="In-app sounds"
          last
          right={<Toggle value={inApp} onChange={setInApp} accessibilityLabel="In-app sounds" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
