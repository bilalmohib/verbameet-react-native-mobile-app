import { cva, type VariantProps } from 'class-variance-authority';
import * as Haptics from 'expo-haptics';
import { type ReactNode, useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { cn } from '@/lib/utils';

/**
 * The button box (height, background, border, radius) is styled with plain
 * inline styles on an Animated.View — never via className. On Android,
 * css-interop's className merge onto Reanimated components silently drops box
 * props (height, borders) while keeping paint props, so Tailwind classes here
 * rendered correctly on web and broke on device. Inline styles are
 * deterministic on every platform. className/textClassName still exist for
 * margins and label overrides.
 */

type Variant = 'accent' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type Size = 'sm' | 'md' | 'lg';

// 44pt is Apple's minimum touch target; lg is the primary-CTA height.
const SIZE: Record<Size, { height: number; paddingHorizontal: number }> = {
  sm: { height: 44, paddingHorizontal: 16 },
  md: { height: 52, paddingHorizontal: 20 },
  lg: { height: 56, paddingHorizontal: 24 },
};

const FILL: Record<Variant, string> = {
  accent: '#007AFF',
  secondary: '#F5F5F7',
  outline: '#FFFFFF',
  ghost: 'transparent',
  destructive: '#FF3B30',
};

const RIPPLE_COLOR: Record<Variant, string> = {
  accent: 'rgba(255,255,255,0.30)',
  secondary: 'rgba(29,29,31,0.10)',
  outline: 'rgba(29,29,31,0.08)',
  ghost: 'rgba(0,122,255,0.12)',
  destructive: 'rgba(255,255,255,0.30)',
};

// #C7C7CC (iOS systemGray3) — stronger than the list-divider hairline so
// button outlines read clearly on white.
const BORDER_COLOR = '#C7C7CC';
const RADIUS = 10; // matches rounded-field

const label = cva('font-inter-semibold text-center', {
  variants: {
    variant: {
      accent: 'text-accent-foreground',
      secondary: 'text-label',
      outline: 'text-label',
      ghost: 'text-accent',
      destructive: 'text-accent-foreground',
    },
    size: { sm: 'text-[15px]', md: 'text-[15px]', lg: 'text-[16px]' },
  },
  defaultVariants: { variant: 'accent', size: 'lg' },
});

type LabelVariants = VariantProps<typeof label>;

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children' | 'disabled'> {
  children?: ReactNode;
  title?: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  textClassName?: string;
  style?: StyleProp<ViewStyle>;
  haptic?: boolean;
  /**
   * Material-style ink ripple from the touch point. Off by default: the Apple
   * press feel (spring + dim) is the house style. Opt in per button.
   */
  ripple?: boolean;
}

export default function Button({
  children,
  title,
  variant = 'accent',
  size = 'lg',
  fullWidth = true,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className,
  textClassName,
  style,
  haptic = true,
  ripple = false,
  onPressIn,
  onPressOut,
  ...rest
}: ButtonProps) {
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  const isInert = disabled || loading;

  const scale = useSharedValue(1);
  const dim = useSharedValue(0);
  const rippleScale = useSharedValue(0);
  const rippleOpacity = useSharedValue(0);
  const rippleDiameter = useSharedValue(0);
  const rippleX = useSharedValue(0);
  const rippleY = useSharedValue(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBounds({ width, height });
  }, []);

  const handlePressIn = useCallback(
    (e: GestureResponderEvent) => {
      scale.value = withSpring(0.975, { damping: 20, stiffness: 400, mass: 0.35 });
      dim.value = withTiming(1, { duration: 90 });

      if (ripple) {
        const { locationX, locationY } = e.nativeEvent;
        // Grow until the ripple covers the corner furthest from the touch.
        const dx = Math.max(locationX, bounds.width - locationX);
        const dy = Math.max(locationY, bounds.height - locationY);
        rippleDiameter.value = 2 * Math.hypot(dx, dy);
        rippleX.value = locationX;
        rippleY.value = locationY;
        rippleScale.value = 0;
        rippleOpacity.value = 1;
        rippleScale.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) });
      }

      if (haptic && Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      }
      onPressIn?.(e);
    },
    [bounds, dim, haptic, onPressIn, ripple, rippleDiameter, rippleOpacity, rippleScale, rippleX, rippleY, scale]
  );

  const handlePressOut = useCallback(
    (e: GestureResponderEvent) => {
      scale.value = withSpring(1, { damping: 16, stiffness: 300, mass: 0.35 });
      dim.value = withTiming(0, { duration: 160 });
      if (ripple) rippleOpacity.value = withTiming(0, { duration: 260, easing: Easing.out(Easing.quad) });
      onPressOut?.(e);
    },
    [dim, onPressOut, ripple, rippleOpacity, scale]
  );

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: 1 - dim.value * 0.14,
  }));

  const rippleStyle = useAnimatedStyle(() => {
    const d = rippleDiameter.value;
    return {
      position: 'absolute',
      width: d,
      height: d,
      borderRadius: d / 2,
      left: rippleX.value - d / 2,
      top: rippleY.value - d / 2,
      opacity: rippleOpacity.value,
      transform: [{ scale: rippleScale.value }],
    };
  });

  // Filled variants can't just fade — a 40%-opacity blue button on white reads
  // as absent. Disable them to a solid gray box with a border instead.
  const filled = variant === 'accent' || variant === 'destructive';
  const disabledFill = isInert && filled;
  const bordered = variant === 'outline' || disabledFill;

  const boxStyle: ViewStyle = {
    height: SIZE[size].height,
    paddingHorizontal: SIZE[size].paddingHorizontal,
    borderRadius: RADIUS,
    backgroundColor: disabledFill ? '#F5F5F7' : FILL[variant],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...(fullWidth ? { width: '100%' } : null),
    ...(bordered ? { borderWidth: 1, borderColor: BORDER_COLOR } : null),
    // Only clip when a ripple needs containing — on Android, overflow:hidden
    // with a borderRadius clips borders.
    ...(ripple ? { overflow: 'hidden' } : null),
    ...(isInert && !filled ? { opacity: 0.4 } : null),
  };

  const content =
    typeof children === 'string' || title ? (
      <Text
        className={cn(
          label({ variant: variant as LabelVariants['variant'], size }),
          disabledFill && 'text-label-secondary',
          textClassName
        )}
        numberOfLines={1}>
        {title ?? children}
      </Text>
    ) : (
      children
    );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isInert, busy: loading }}
      disabled={isInert}
      onLayout={ripple ? onLayout : undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={cn(fullWidth ? 'w-full' : 'self-start', className)}
      {...rest}>
      <Animated.View style={[boxStyle, pressStyle, style]}>
        {ripple ? (
          <Animated.View
            pointerEvents="none"
            style={[rippleStyle, { backgroundColor: RIPPLE_COLOR[variant] }]}
          />
        ) : null}

        {loading ? (
          <ActivityIndicator size="small" color={filled ? '#FFFFFF' : '#007AFF'} />
        ) : (
          <>
            {leftIcon ? (
              <View style={{ position: 'absolute', left: 20 }}>{leftIcon}</View>
            ) : null}
            {content}
            {rightIcon ? (
              <View style={{ position: 'absolute', right: 20 }}>{rightIcon}</View>
            ) : null}
          </>
        )}
      </Animated.View>
    </Pressable>
  );
}
