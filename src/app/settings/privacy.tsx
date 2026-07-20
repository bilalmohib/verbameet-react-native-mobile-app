import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import Toggle from '@/components/common/Toggle';

export default function PrivacySettings() {
  const [lastSeen, setLastSeen] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [typing, setTyping] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Privacy" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Visibility</SectionLabel>
        <Row
          title="Last seen & online"
          right={<Toggle value={lastSeen} onChange={setLastSeen} accessibilityLabel="Last seen and online" />}
        />
        <Row
          title="Read receipts"
          right={<Toggle value={readReceipts} onChange={setReadReceipts} accessibilityLabel="Read receipts" />}
        />
        <Row
          title="Typing indicators"
          last
          right={<Toggle value={typing} onChange={setTyping} accessibilityLabel="Typing indicators" />}
        />

        <SectionLabel>Who can reach me</SectionLabel>
        <Row
          title="Profile photo"
          right={<Text className="font-inter text-[15px] text-label-secondary">Contacts</Text>}
          chevron
          onPress={() => {}}
        />
        <Row
          title="Contact requests"
          right={<Text className="font-inter text-[15px] text-label-secondary">Everyone</Text>}
          chevron
          last
          onPress={() => {}}
        />

        <SectionLabel>Blocked</SectionLabel>
        <Row
          title="Blocked contacts"
          left={<Ionicons name="ban-outline" size={20} color="#1D1D1F" />}
          right={<Text className="font-inter text-[15px] text-label-secondary">2</Text>}
          chevron
          last
          onPress={() => {}}
        />

        <View className="px-5 pt-4">
          <Text className="font-inter text-[12px] leading-[18px] text-label-secondary">
            Blocked contacts can’t message or call you, and won’t see your online status.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
