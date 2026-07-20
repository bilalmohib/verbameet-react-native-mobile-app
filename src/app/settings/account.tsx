import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import { me } from '@/data/mock';

const secondary = (value: string) => (
  <Text className="font-inter text-[15px] text-label-secondary">{value}</Text>
);

export default function AccountSettings() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Account" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Sign-in</SectionLabel>
        <Row title="Email" right={secondary(me.email)} chevron onPress={() => {}} />
        <Row title="Phone number" right={secondary('Add')} chevron onPress={() => {}} />
        <Row title="Password" right={secondary('Change')} chevron last onPress={() => {}} />

        <SectionLabel>Connected accounts</SectionLabel>
        <Row
          title="Google"
          left={<Ionicons name="logo-google" size={19} color="#1D1D1F" />}
          right={<Text className="font-inter text-[15px] text-success">Connected</Text>}
          last
          onPress={() => {}}
        />

        <SectionLabel>Danger zone</SectionLabel>
        <Row title="Deactivate account" destructive onPress={() => {}} />
        <Row title="Delete account" destructive last onPress={() => {}} />

        <View className="px-5 pt-4">
          <Text className="font-inter text-[12px] leading-[18px] text-label-secondary">
            Deleting your account permanently removes your profile, chats, and contacts. This cannot
            be undone.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
