import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { cn } from '@/lib/utils';

export interface LogoProps {
  size?: number;
  className?: string;
}

/** Rounded-square app mark. Drawn rather than shipped as an asset. */
export default function Logo({ size = 64, className }: LogoProps) {
  return (
    <View
      className={cn('items-center justify-center bg-accent', className)}
      style={{ width: size, height: size, borderRadius: size * 0.26 }}>
      <Ionicons name="videocam" size={size * 0.5} color="#FFFFFF" />
    </View>
  );
}
