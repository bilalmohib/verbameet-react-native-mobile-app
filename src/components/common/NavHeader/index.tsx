import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import Container from '@/components/common/Container';

export interface NavHeaderProps {
  title: string;
  /** Optional trailing control (e.g. an edit/save action). */
  right?: ReactNode;
}

/** Standard back-and-title bar for pushed detail screens. */
export default function NavHeader({ title, right }: NavHeaderProps) {
  const router = useRouter();

  return (
    <Container className="h-12 flex-row items-center border-b border-separator/60">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        hitSlop={12}
        onPress={() => router.back()}
        className="w-8 active:opacity-50">
        <Ionicons name="chevron-back" size={26} color="#007AFF" />
      </Pressable>

      <Text className="flex-1 text-center font-inter-semibold text-[17px] text-label" numberOfLines={1}>
        {title}
      </Text>

      {/* Balances the back button so the title stays centered. */}
      <View className="w-8 items-end">{right}</View>
    </Container>
  );
}
