import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Container from '@/components/common/Container';
import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import { me } from '@/data/mock';

export default function ProfileSettings() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Profile" right={<Text className="font-inter-semibold text-[15px] text-accent">Edit</Text>} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <Container className="items-center gap-3 py-7">
          <View className="relative">
            <Avatar name={me.name} photo={me.photo} size="xl" />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Change photo"
              className="absolute -bottom-0.5 -right-0.5 h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-accent active:opacity-80">
              <Ionicons name="camera" size={15} color="#FFFFFF" />
            </Pressable>
          </View>
          <View className="items-center gap-0.5">
            <Text className="font-inter-bold text-[20px] text-label">{me.name}</Text>
            <Text className="font-inter text-[14px] text-label-secondary">{me.email}</Text>
          </View>
        </Container>

        <SectionLabel>Public info</SectionLabel>
        <Row title="Name" right={<Text className="font-inter text-[15px] text-label-secondary">{me.name}</Text>} chevron onPress={() => {}} />
        <Row title="Username" right={<Text className="font-inter text-[15px] text-label-secondary">@bilal</Text>} chevron onPress={() => {}} />
        <Row
          title="Status"
          subtitle="Available"
          chevron
          last
          onPress={() => {}}
        />

        <SectionLabel>Sharing</SectionLabel>
        <Row
          title="Share via QR code"
          left={<Ionicons name="qr-code-outline" size={20} color="#1D1D1F" />}
          chevron
          onPress={() => {}}
        />
        <Row
          title="Share profile link"
          left={<Ionicons name="link-outline" size={20} color="#1D1D1F" />}
          chevron
          last
          onPress={() => {}}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
