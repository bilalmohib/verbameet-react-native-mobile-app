import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { cn } from '@/lib/utils';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  className?: string;
}

export default function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <View className={cn('gap-2', className)}>
      {label ? (
        <Text className="font-inter-medium text-[13px] text-label-secondary">{label}</Text>
      ) : null}
      <TextInput
        placeholderTextColor="#6E6E73"
        className="h-12 rounded-field bg-surface-grouped px-3.5 font-inter text-[15px] text-label"
        {...props}
      />
    </View>
  );
}
