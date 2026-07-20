import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { Alert, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { Row, SectionLabel } from '@/components/common/List';
import { Heading2 } from '@/components/Typography';

type IconName = keyof typeof Ionicons.glyphMap;

const GROUPS: { label: string; rows: { icon: IconName; title: string; route: Href }[] }[] = [
  {
    label: 'Account',
    rows: [
      { icon: 'person-circle-outline', title: 'Profile', route: '/settings/profile' },
      { icon: 'person-outline', title: 'Account', route: '/settings/account' },
      { icon: 'hand-left-outline', title: 'Privacy', route: '/settings/privacy' },
      { icon: 'shield-checkmark-outline', title: 'Security', route: '/settings/security' },
    ],
  },
  {
    label: 'Preferences',
    rows: [
      { icon: 'notifications-outline', title: 'Notifications', route: '/settings/notifications' },
      { icon: 'color-palette-outline', title: 'Appearance', route: '/settings/appearance' },
      { icon: 'file-tray-full-outline', title: 'Data and Storage', route: '/settings/data' },
    ],
  },
  {
    label: 'Support',
    rows: [
      { icon: 'help-circle-outline', title: 'Help & Support', route: '/settings/help' },
      { icon: 'information-circle-outline', title: 'About VerbaMeet', route: '/settings/about' },
    ],
  },
];

export default function Settings() {
  const router = useRouter();

  const logout = () => router.replace('/sign-in');

  const confirmLogout = () => {
    // Web has no native action sheet — confirm inline instead.
    if (Platform.OS === 'web') {
      logout();
      return;
    }
    Alert.alert('Log Out', 'Are you sure you want to log out of VerbaMeet?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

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
                onPress={() => router.push(row.route)}
              />
            ))}
          </View>
        ))}

        <Container className="pt-8">
          <Button
            variant="secondary"
            title="Log Out"
            textClassName="text-error"
            leftIcon={<Ionicons name="log-out-outline" size={18} color="#FF3B30" />}
            onPress={confirmLogout}
          />
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}
