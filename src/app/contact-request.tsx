import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { Heading4 } from '@/components/Typography';
import { pendingRequests } from '@/data/mock';

export default function ContactRequest() {
  const router = useRouter();
  const request = pendingRequests[0];

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <Container className="h-11 flex-row items-center justify-between">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={() => router.back()}
          className="active:opacity-50">
          <Ionicons name="arrow-back" size={22} color="#1D1D1F" />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="More options" hitSlop={12} className="active:opacity-50">
          <Ionicons name="ellipsis-horizontal" size={20} color="#1D1D1F" />
        </Pressable>
      </Container>

      <Container className="flex-1 items-center justify-center gap-6">
        <View className="relative">
          <Avatar name={request.name} photo={request.photo} tint={request.tint} size="xl" />
          <View className="absolute -right-1 -top-1 h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-accent">
            <Text className="font-inter-semibold text-[11px] text-accent-foreground">1</Text>
          </View>
        </View>

        <View className="items-center gap-1.5">
          <Heading4>{request.name}</Heading4>
          <Text className="font-inter text-[13px] text-label-secondary">{request.email}</Text>
          <Text className="mt-1 font-inter text-[14px] text-label-secondary">
            wants to connect with you
          </Text>
        </View>

        <View className="mt-2 w-full gap-3">
          <Button title="Accept" onPress={() => router.back()} />
          <Button variant="outline" title="Decline" onPress={() => router.back()} />
          <Button variant="ghost" title="Block" textClassName="text-error" onPress={() => router.back()} />
        </View>
      </Container>
    </SafeAreaView>
  );
}
