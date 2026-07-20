import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import Logo from '@/components/common/Logo';
import NavHeader from '@/components/common/NavHeader';

type IconName = keyof typeof Ionicons.glyphMap;

const LINKS: { icon: IconName; title: string }[] = [
  { icon: 'globe-outline', title: 'Website' },
  { icon: 'sparkles-outline', title: "What's new" },
  { icon: 'document-text-outline', title: 'Open-source licenses' },
];

export default function About() {
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="About" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <View className="items-center gap-3 py-9">
          <Logo size={72} />
          <View className="items-center gap-1">
            <Text className="font-inter-bold text-[22px] text-label">VerbaMeet</Text>
            <Text className="font-inter text-[13px] text-label-secondary">Version {version}</Text>
          </View>
        </View>

        <SectionLabel>Learn more</SectionLabel>
        {LINKS.map((r, i) => (
          <Row
            key={r.title}
            title={r.title}
            left={<Ionicons name={r.icon} size={20} color="#1D1D1F" />}
            chevron
            last={i === LINKS.length - 1}
            onPress={() => {}}
          />
        ))}

        <View className="items-center gap-2 px-5 pt-10">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="lock-closed" size={13} color="#6E6E73" />
            <Text className="font-inter text-[12px] text-label-secondary">End-to-end encrypted</Text>
          </View>
          <Text className="font-inter text-[12px] text-label-secondary">
            © {new Date().getFullYear()} VerbaMeet
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
