import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';

export interface ContainerProps extends ViewProps {
  children: ReactNode;
  className?: string;
}

/**
 * Owns the horizontal gutter for every screen so padding stays consistent.
 * Sections that bleed to the edge (carousels, media) should sit outside it.
 */
const Container = ({ children, className, ...props }: ContainerProps) => {
  return (
    <View className={cn('mx-auto w-full max-w-[600px] px-5 sm:px-6 lg:px-8', className)} {...props}>
      {children}
    </View>
  );
};

export default Container;
