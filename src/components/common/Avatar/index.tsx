import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { cn } from '@/lib/utils';

const SIZES = { xs: 28, sm: 36, md: 44, lg: 56, xl: 96 } as const;

export interface AvatarProps {
  name: string;
  photo?: string;
  /** Background for the initials fallback. */
  tint?: string;
  size?: keyof typeof SIZES;
  online?: boolean;
  className?: string;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  // Group names ("Team Marketing") read better with both initials.
  const second = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + second).toUpperCase();
}

export default function Avatar({
  name,
  photo,
  tint = '#6E6E73',
  size = 'md',
  online,
  className,
}: AvatarProps) {
  const px = SIZES[size];
  const dot = Math.max(9, Math.round(px * 0.24));

  return (
    <View className={cn('relative', className)} style={{ width: px, height: px }}>
      {photo ? (
        <Image
          source={{ uri: photo }}
          style={{ width: px, height: px, borderRadius: px / 2 }}
          contentFit="cover"
          transition={160}
          cachePolicy="memory-disk"
        />
      ) : (
        <View
          className="items-center justify-center"
          style={{ width: px, height: px, borderRadius: px / 2, backgroundColor: tint }}>
          <Text
            className="font-inter-semibold text-white"
            style={{ fontSize: Math.round(px * 0.36) }}>
            {initials(name)}
          </Text>
        </View>
      )}

      {online ? (
        <View
          className="absolute bottom-0 right-0 border-2 border-white bg-success"
          style={{ width: dot, height: dot, borderRadius: dot / 2 }}
        />
      ) : null}
    </View>
  );
}
