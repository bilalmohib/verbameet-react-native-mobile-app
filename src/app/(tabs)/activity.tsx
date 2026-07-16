import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Container from '@/components/common/Container';
import { Heading2 } from '@/components/Typography';
import { activity, type ActivityItem } from '@/data/mock';

type IconName = keyof typeof Ionicons.glyphMap;

const KIND: Record<ActivityItem['kind'], { icon: IconName; route?: string }> = {
  request: { icon: 'person-add-outline', route: '/contact-request' },
  meeting: { icon: 'videocam-outline', route: '/meeting/details' },
  // A real incoming call arrives via push; this keeps the screen reachable.
  missed: { icon: 'call-outline', route: '/call/incoming' },
  security: { icon: 'shield-checkmark-outline' },
};

export default function Activity() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <Container className="h-11 justify-center">
        <Heading2>Activity</Heading2>
      </Container>

      <FlatList
        data={activity}
        keyExtractor={(a) => a.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-4 pt-2"
        renderItem={({ item }) => {
          const meta = KIND[item.kind];
          return (
            <Pressable
              accessibilityRole={meta.route ? 'button' : undefined}
              disabled={!meta.route}
              onPress={() => meta.route && router.push(meta.route as never)}
              className="active:bg-surface-grouped">
              <Container className="flex-row items-start gap-3 py-3">
                <View className="mt-0.5 h-9 w-9 items-center justify-center rounded-full bg-surface-grouped">
                  <Ionicons name={meta.icon} size={17} color="#1D1D1F" />
                </View>

                <View className="flex-1 gap-0.5 border-b border-separator/60 pb-3">
                  <View className="flex-row items-center gap-2">
                    <Text className="flex-1 font-inter-semibold text-[15px] text-label" numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text className="font-inter text-[12px] text-label-secondary">{item.time}</Text>
                    {item.unread ? <View className="h-2 w-2 rounded-full bg-accent" /> : null}
                  </View>
                  <Text className="font-inter text-[13px] leading-5 text-label-secondary">
                    {item.detail}
                  </Text>
                </View>
              </Container>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}
