import { Ionicons } from '@expo/vector-icons';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';

type IconName = keyof typeof Ionicons.glyphMap;

const HELP: { icon: IconName; title: string }[] = [
  { icon: 'help-circle-outline', title: 'FAQ' },
  { icon: 'mail-outline', title: 'Contact us' },
  { icon: 'bug-outline', title: 'Report a problem' },
];

const LEGAL: { icon: IconName; title: string }[] = [
  { icon: 'document-text-outline', title: 'Terms of Service' },
  { icon: 'shield-outline', title: 'Privacy Policy' },
];

export default function HelpSettings() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Help & Support" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Get help</SectionLabel>
        {HELP.map((r, i) => (
          <Row
            key={r.title}
            title={r.title}
            left={<Ionicons name={r.icon} size={20} color="#1D1D1F" />}
            chevron
            last={i === HELP.length - 1}
            onPress={() => {}}
          />
        ))}

        <SectionLabel>Legal</SectionLabel>
        {LEGAL.map((r, i) => (
          <Row
            key={r.title}
            title={r.title}
            left={<Ionicons name={r.icon} size={20} color="#1D1D1F" />}
            chevron
            last={i === LEGAL.length - 1}
            onPress={() => {}}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
