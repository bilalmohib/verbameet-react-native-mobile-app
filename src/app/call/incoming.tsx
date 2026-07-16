import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import { getContact } from '@/data/mock';

function CallAction({
  icon,
  label,
  color,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <View className="items-center gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        className="h-16 w-16 items-center justify-center rounded-full active:opacity-70"
        style={{ backgroundColor: color }}>
        <Ionicons name={icon} size={24} color="#FFFFFF" />
      </Pressable>
      <Text className="font-inter text-[12px] text-white/70">{label}</Text>
    </View>
  );
}

export default function IncomingCall() {
  const router = useRouter();
  const contact = getContact('usman');
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 900, easing: Easing.inOut(Easing.quad) }),
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) })
      ),
      -1
    );
  }, [pulse]);

  const ringStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  return (
    <View className="flex-1 bg-[#1C1C1E]">
      <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
        <View className="flex-1 items-center justify-center gap-5">
          <Animated.View style={ringStyle}>
            <Avatar name={contact.name} photo={contact.photo} size="xl" />
          </Animated.View>

          <View className="items-center gap-1.5">
            <Text className="font-inter-semibold text-[22px] text-white">{contact.name}</Text>
            <Text className="font-inter text-[13px] text-white/60">Incoming Video Call</Text>
          </View>
        </View>

        <View className="flex-row items-start justify-center gap-10 pb-10">
          <CallAction icon="chatbubble" label="Message" color="#3A3A3C" onPress={() => router.back()} />
          <CallAction icon="call" label="Decline" color="#FF3B30" onPress={() => router.back()} />
          <CallAction
            icon="videocam"
            label="Accept"
            color="#34C759"
            onPress={() => router.replace('/meeting/room')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
