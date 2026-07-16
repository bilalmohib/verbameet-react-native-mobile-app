import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { Platform, Pressable } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const TRACK_W = 51;
const TRACK_H = 31;
const KNOB = 27;

export interface ToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel?: string;
}

export default function Toggle({ value, onChange, accessibilityLabel }: ToggleProps) {
  const progress = useDerivedValue(() => withTiming(value ? 1 : 0, { duration: 200 }), [value]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], ['#E4E4E8', '#0A5EE8']),
  }));

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(value ? TRACK_W - KNOB - 2 : 2, { damping: 18, stiffness: 260 }) }],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => {
        if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
        onChange(!value);
      }}>
      <Animated.View
        style={[{ width: TRACK_W, height: TRACK_H, borderRadius: TRACK_H / 2, justifyContent: 'center' }, trackStyle]}>
        <Animated.View
          style={[
            {
              width: KNOB,
              height: KNOB,
              borderRadius: KNOB / 2,
              backgroundColor: '#FFFFFF',
              shadowColor: '#000',
              shadowOpacity: 0.15,
              shadowRadius: 3,
              shadowOffset: { width: 0, height: 2 },
              elevation: 2,
            },
            knobStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}
