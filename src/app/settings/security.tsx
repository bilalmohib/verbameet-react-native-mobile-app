import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import Toggle from '@/components/common/Toggle';

export default function SecuritySettings() {
  const [twoStep, setTwoStep] = useState(true);
  const [appLock, setAppLock] = useState(false);
  const [alerts, setAlerts] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Security" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Sign-in protection</SectionLabel>
        <Row
          title="Two-step verification"
          subtitle={twoStep ? 'On' : 'Off'}
          right={<Toggle value={twoStep} onChange={setTwoStep} accessibilityLabel="Two-step verification" />}
        />
        <Row
          title="App lock"
          subtitle="Require Face ID to open"
          last
          right={<Toggle value={appLock} onChange={setAppLock} accessibilityLabel="App lock" />}
        />

        <SectionLabel>Devices</SectionLabel>
        <Row
          title="Active sessions"
          left={<Ionicons name="phone-portrait-outline" size={20} color="#1D1D1F" />}
          right={<Text className="font-inter text-[15px] text-label-secondary">2</Text>}
          chevron
          onPress={() => {}}
        />
        <Row
          title="Security alerts"
          last
          right={<Toggle value={alerts} onChange={setAlerts} accessibilityLabel="Security alerts" />}
        />

        <View className="mx-5 mt-6 flex-row gap-3 rounded-card bg-surface-grouped p-4">
          <Ionicons name="lock-closed" size={18} color="#34C759" />
          <Text className="flex-1 font-inter text-[13px] leading-[19px] text-label-secondary">
            Your messages and calls are secured with end-to-end encryption. Encryption keys never
            leave your device.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
