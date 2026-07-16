import { Ionicons } from '@expo/vector-icons';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Container from '@/components/common/Container';
import { Row, SectionLabel } from '@/components/common/List';
import { Heading2 } from '@/components/Typography';

type IconName = keyof typeof Ionicons.glyphMap;

const GROUPS: { label: string; rows: { icon: IconName; title: string }[] }[] = [
  {
    label: 'Account',
    rows: [
      { icon: 'person-circle-outline', title: 'Profile' },
      { icon: 'person-outline', title: 'Account' },
      { icon: 'hand-left-outline', title: 'Privacy' },
      { icon: 'shield-checkmark-outline', title: 'Security' },
    ],
  },
  {
    label: 'Preferences',
    rows: [
      { icon: 'notifications-outline', title: 'Notifications' },
      { icon: 'color-palette-outline', title: 'Appearance' },
      { icon: 'file-tray-full-outline', title: 'Data and Storage' },
    ],
  },
  {
    label: 'Support',
    rows: [
      { icon: 'help-circle-outline', title: 'Help & Support' },
      { icon: 'information-circle-outline', title: 'About VerbaMeet' },
    ],
  },
];

export default function Settings() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <Container className="h-11 justify-center">
        <Heading2>Settings</Heading2>
      </Container>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-6">
        {GROUPS.map((group) => (
          <View key={group.label}>
            <SectionLabel>{group.label}</SectionLabel>
            {group.rows.map((row, i) => (
              <Row
                key={row.title}
                title={row.title}
                chevron
                last={i === group.rows.length - 1}
                left={<Ionicons name={row.icon} size={20} color="#1D1D1F" />}
                onPress={() => {}}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
