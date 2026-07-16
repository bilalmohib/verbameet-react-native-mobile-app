import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import Container from '@/components/common/Container';
import { cn } from '@/lib/utils';

export interface ScreenHeaderProps {
  title?: string;
  showBack?: boolean;
  right?: ReactNode;
  className?: string;
}

export default function ScreenHeader({ title, showBack, right, className }: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <Container className={cn('h-12 flex-row items-center', className)}>
      <View className="w-16 items-start">
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={12}
            onPress={() => router.back()}
            className="active:opacity-50">
            <Ionicons name="chevron-back" size={24} color="#0B0B0F" />
          </Pressable>
        ) : null}
      </View>

      <Text className="flex-1 text-center font-inter-semibold text-[17px] text-heading">
        {title}
      </Text>

      <View className="w-16 items-end">{right}</View>
    </Container>
  );
}
