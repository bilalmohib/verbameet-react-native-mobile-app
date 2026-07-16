import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Logo from '@/components/common/Logo';
import { Heading3 } from '@/components/Typography';

export default function Splash() {
  const router = useRouter();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, { duration: 1200 });
    const t = setTimeout(() => router.replace('/sign-in'), 1500);
    return () => clearTimeout(t);
  }, [progress, router]);

  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <View className="flex-1 items-center justify-center gap-5">
        <Animated.View entering={FadeIn.duration(400)}>
          <Logo size={72} />
        </Animated.View>

        <Animated.View entering={FadeIn.delay(120).duration(400)} className="items-center gap-2">
          <Heading3>VerbaMeet</Heading3>
          <Text className="text-center font-inter text-[14px] leading-5 text-label-secondary">
            Private conversations.{'\n'}Meaningful connections.
          </Text>
        </Animated.View>
      </View>

      <View className="items-center gap-5 pb-4">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="shield-checkmark-outline" size={13} color="#6E6E73" />
          <Text className="font-inter text-[12px] text-label-secondary">End-to-end encrypted</Text>
        </View>

        <View className="h-1 w-24 overflow-hidden rounded-full bg-surface-grouped">
          <Animated.View className="h-full rounded-full bg-accent" style={barStyle} />
        </View>
      </View>
    </SafeAreaView>
  );
}
