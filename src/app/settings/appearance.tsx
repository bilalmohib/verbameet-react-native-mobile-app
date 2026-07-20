import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import Container from '@/components/common/Container';
import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import { cn } from '@/lib/utils';

// Dark/System are shown but disabled — the app is light-only until the design
// defines a dark theme (see README roadmap).
const THEMES = [
  { id: 'light', label: 'Light', enabled: true },
  { id: 'dark', label: 'Dark', enabled: false },
  { id: 'system', label: 'System', enabled: false },
] as const;

const secondary = (value: string) => (
  <Text className="font-inter text-[15px] text-label-secondary">{value}</Text>
);

export default function AppearanceSettings() {
  const [theme, setTheme] = useState<string>('light');

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Appearance" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Theme</SectionLabel>
        {THEMES.map((t, i) => (
          <Pressable
            key={t.id}
            accessibilityRole="button"
            accessibilityState={{ selected: theme === t.id, disabled: !t.enabled }}
            disabled={!t.enabled}
            onPress={() => setTheme(t.id)}
            className={cn('active:bg-surface-grouped', !t.enabled && 'opacity-40')}>
            <Container>
              <View
                className={cn(
                  'min-h-[52px] flex-row items-center justify-between py-2',
                  i === THEMES.length - 1 ? '' : 'border-b border-separator/60'
                )}>
                <Text className="font-inter-medium text-[16px] text-label">{t.label}</Text>
                {theme === t.id ? (
                  <Ionicons name="checkmark" size={20} color="#007AFF" />
                ) : !t.enabled ? (
                  <Text className="font-inter text-[13px] text-label-secondary">Soon</Text>
                ) : null}
              </View>
            </Container>
          </Pressable>
        ))}

        <SectionLabel>Display</SectionLabel>
        <Row title="Text size" right={secondary('Default')} chevron onPress={() => {}} />
        <Row title="Chat wallpaper" right={secondary('Default')} chevron onPress={() => {}} />
        <Row title="App icon" right={secondary('Default')} chevron last onPress={() => {}} />
      </ScrollView>
    </SafeAreaView>
  );
}
