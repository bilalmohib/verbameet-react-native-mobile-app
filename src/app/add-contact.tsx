import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { Heading3 } from '@/components/Typography';
import TextField from '@/components/common/TextField';

export default function AddContact() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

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

      <Container className="flex-1 pt-4">
        <Heading3>Add Contact</Heading3>
        <Text className="mt-2 font-inter text-[14px] leading-5 text-label-secondary">
          Enter the email of the person you want to connect with.
        </Text>

        <View className="mt-7">
          <TextField
            label="Email address"
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            inputMode="email"
          />
        </View>

        <View className="mt-5 flex-row gap-3 rounded-card bg-surface-grouped p-3.5">
          <Ionicons name="mail-outline" size={18} color="#6E6E73" />
          <Text className="flex-1 font-inter text-[13px] leading-5 text-label-secondary">
            We’ll send an invitation to connect. They can join VerbaMeet to start chatting and
            meeting.
          </Text>
        </View>

        <View className="mt-6">
          <Button
            title={sent ? 'Invitation sent' : 'Send invitation'}
            disabled={!valid || sent}
            onPress={() => setSent(true)}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          className="mt-auto flex-row items-center justify-center gap-2 py-4 active:opacity-50">
          <Ionicons name="person-add-outline" size={16} color="#007AFF" />
          <Text className="font-inter-medium text-[14px] text-accent">Import from Contacts</Text>
        </Pressable>
      </Container>
    </SafeAreaView>
  );
}
