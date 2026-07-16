import { cva, type VariantProps } from 'class-variance-authority';
import * as Haptics from 'expo-haptics';
import { cssInterop } from 'nativewind';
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

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
// Locally-created animated components aren't in css-interop's map — register so
// `className` resolves to styles instead of being dropped.
cssInterop(AnimatedPressable, { className: 'style' });

const button = cva('flex-row items-center justify-center overflow-hidden rounded-field', {
  variants: {
    variant: {
      accent: 'bg-accent',
      secondary: 'bg-surface-grouped',
      outline: 'bg-surface border border-separator',
      ghost: 'bg-transparent',
      destructive: 'bg-error',
    },
    size: {
      // 44pt is Apple's minimum touch target.
      sm: 'h-11 px-4 gap-1.5',
      md: 'h-12 px-5 gap-2',
      lg: 'h-[50px] px-6 gap-2',
    },
    fullWidth: { true: 'w-full', false: 'self-start' },
    disabled: { true: 'opacity-40', false: '' },
  },
  defaultVariants: { variant: 'accent', size: 'lg', fullWidth: true, disabled: false },
});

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

type ButtonVariants = VariantProps<typeof button>;

const RIPPLE_COLOR: Record<NonNullable<ButtonVariants['variant']>, string> = {
  accent: 'rgba(255,255,255,0.30)',
  secondary: 'rgba(29,29,31,0.10)',
  outline: 'rgba(29,29,31,0.08)',
  ghost: 'rgba(0,122,255,0.12)',
  destructive: 'rgba(255,255,255,0.30)',
};

export interface ButtonProps
  extends Omit<PressableProps, 'style' | 'children' | 'disabled'>,
    Omit<ButtonVariants, 'disabled'> {
  children?: ReactNode;
  title?: string;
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

  const containerStyle = useAnimatedStyle(() => ({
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

  const content =
    typeof children === 'string' || title ? (
      <Text className={cn(label({ variant, size }), textClassName)} numberOfLines={1}>
        {title ?? children}
      </Text>
    ) : (
      children
    );

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isInert, busy: loading }}
      disabled={isInert}
      onLayout={ripple ? onLayout : undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={cn(button({ variant, size, fullWidth, disabled: isInert }), className)}
      style={[containerStyle, style]}
      {...rest}>
      {ripple ? (
        <Animated.View
          pointerEvents="none"
          style={[rippleStyle, { backgroundColor: RIPPLE_COLOR[variant ?? 'accent'] }]}
        />
      ) : null}

      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'accent' || variant === 'destructive' ? '#FFFFFF' : '#007AFF'}
        />
      ) : (
        <>
          {leftIcon ? <View className="absolute left-5">{leftIcon}</View> : null}
          {content}
          {rightIcon ? <View className="absolute right-5">{rightIcon}</View> : null}
        </>
      )}
    </AnimatedPressable>
  );
}
