import { Ionicons } from '@expo/vector-icons';
import { TextInput, View, type TextInputProps } from 'react-native';

import { cn } from '@/lib/utils';

export interface SearchFieldProps extends TextInputProps {
  className?: string;
}

export default function SearchField({ className, ...props }: SearchFieldProps) {
  return (
    <View
      className={cn(
        'h-10 flex-row items-center gap-2 rounded-field bg-surface-grouped px-3',
        className
      )}>
      <Ionicons name="search" size={16} color="#6E6E73" />
      <TextInput
        placeholderTextColor="#6E6E73"
        className="h-full flex-1 font-inter text-[15px] text-label"
        {...props}
      />
    </View>
  );
}
