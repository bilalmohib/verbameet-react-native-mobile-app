import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import GoogleIcon from '@/components/common/GoogleIcon';
import TextField from '@/components/common/TextField';
import { Heading3 } from '@/components/Typography';

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <Container className="h-11 justify-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={() => router.back()}
          className="w-8 active:opacity-50">
          <Ionicons name="arrow-back" size={22} color="#1D1D1F" />
        </Pressable>
      </Container>

      <Container className="flex-1 justify-center">
        <Animated.View entering={FadeIn.duration(360)} className="items-center gap-2">
          <Heading3>Welcome back</Heading3>
          <Text className="font-inter text-[14px] text-label-secondary">
            Sign in to your VerbaMeet account
          </Text>
        </Animated.View>

        <View className="mt-8 gap-4">
          <TextField
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            inputMode="email"
          />

          <Button title="Continue" disabled={!valid} onPress={() => router.replace('/(tabs)')} />
        </View>

        <View className="my-7 flex-row items-center gap-3">
          <View className="h-px flex-1 bg-separator" />
          <Text className="font-inter text-[12px] text-label-secondary">or continue with</Text>
          <View className="h-px flex-1 bg-separator" />
        </View>

        <Button
          variant="outline"
          title="Sign in with Google"
          leftIcon={<GoogleIcon size={18} />}
          onPress={() => router.replace('/(tabs)')}
        />

        <Text className="mt-8 text-center font-inter text-[12px] leading-5 text-label-secondary">
          By continuing, you agree to our{'\n'}
          <Text className="text-accent">Terms of Service</Text>
          <Text> and </Text>
          <Text className="text-accent">Privacy Policy</Text>
        </Text>
      </Container>
    </SafeAreaView>
  );
}
