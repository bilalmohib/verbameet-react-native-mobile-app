import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import Container from '@/components/common/Container';
import { cn } from '@/lib/utils';

/** Uppercase group label above a list section (Apple Contacts / Settings style). */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Container className={cn('pb-2 pt-6', className)}>
      <Text className="font-inter-medium text-[12px] uppercase tracking-[0.6px] text-label-secondary">
        {children}
      </Text>
    </Container>
  );
}

export interface RowProps {
  title: string;
  subtitle?: string;
  left?: ReactNode;
  right?: ReactNode;
  onPress?: () => void;
  /** Show the disclosure chevron. */
  chevron?: boolean;
  /** Hide the hairline under the last row of a group. */
  last?: boolean;
  destructive?: boolean;
  className?: string;
}

export function Row({
  title,
  subtitle,
  left,
  right,
  onPress,
  chevron = false,
  last = false,
  destructive = false,
  className,
}: RowProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      className={cn(onPress ? 'active:bg-surface-grouped' : '', className)}>
      <Container className="flex-row items-center gap-3">
        {left ? <View className="py-2">{left}</View> : null}

        {/* Hairline starts after the leading element, as in Apple's lists. */}
        <View
          className={cn(
            'min-h-[52px] flex-1 flex-row items-center gap-3 py-2',
            last ? '' : 'border-b border-separator/60'
          )}>
          <View className="flex-1">
            <Text
              className={cn(
                'font-inter-medium text-[16px]',
                destructive ? 'text-error' : 'text-label'
              )}
              numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text className="mt-0.5 font-inter text-[13px] text-label-secondary" numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>

          {right}
          {chevron ? <Ionicons name="chevron-forward" size={16} color="#C7C7CC" /> : null}
        </View>
      </Container>
    </Pressable>
  );
}
