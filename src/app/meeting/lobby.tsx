import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { me, meeting, participants } from '@/data/mock';
import { cn } from '@/lib/utils';

type IconName = keyof typeof Ionicons.glyphMap;

function DeviceToggle({
  icon,
  offIcon,
  label,
  on,
  onToggle,
}: {
  icon: IconName;
  offIcon: IconName;
  label: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <View className="items-center gap-1.5">
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: on }}
        accessibilityLabel={`${label}, ${on ? 'on' : 'off'}`}
        onPress={onToggle}
        className={cn(
          'h-12 w-12 items-center justify-center rounded-full active:opacity-70',
          on ? 'bg-surface-grouped' : 'bg-error'
        )}>
        <Ionicons name={on ? icon : offIcon} size={20} color={on ? '#1D1D1F' : '#FFFFFF'} />
      </Pressable>
      <Text className="font-inter text-[11px] text-label">{label}</Text>
      <Text className="font-inter text-[10px] text-label-secondary">{on ? 'On' : 'Off'}</Text>
    </View>
  );
}

export default function Lobby() {
  const router = useRouter();
  const [camera, setCamera] = useState(true);
  const [mic, setMic] = useState(true);
  const [speaker, setSpeaker] = useState(true);
  const [effects, setEffects] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <Container className="h-11 flex-row items-center justify-between">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={() => router.back()}
          className="active:opacity-50">
          <Ionicons name="arrow-back" size={22} color="#1D1D1F" />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Meeting settings" hitSlop={12} className="active:opacity-50">
          <Ionicons name="settings-outline" size={20} color="#1D1D1F" />
        </Pressable>
      </Container>

      <Container className="pt-3">
        <Text className="font-inter-semibold text-[18px] text-label">{meeting.title}</Text>
        <Text className="mt-1 font-inter text-[13px] text-label-secondary">
          {participants.length - 1} participants
        </Text>
      </Container>

      <Container className="flex-1 pt-5">
        <View className="flex-1 overflow-hidden rounded-card bg-surface-grouped">
          {camera ? (
            <Image source={{ uri: me.photo }} style={{ flex: 1 }} contentFit="cover" transition={200} />
          ) : (
            <View className="flex-1 items-center justify-center gap-3">
              <Ionicons name="videocam-off-outline" size={28} color="#6E6E73" />
              <Text className="font-inter text-[13px] text-label-secondary">Camera is off</Text>
            </View>
          )}
        </View>
      </Container>

      <Container className="flex-row justify-around pt-6">
        <DeviceToggle icon="videocam" offIcon="videocam-off" label="Camera" on={camera} onToggle={() => setCamera((v) => !v)} />
        <DeviceToggle icon="mic" offIcon="mic-off" label="Mic" on={mic} onToggle={() => setMic((v) => !v)} />
        <DeviceToggle icon="volume-high" offIcon="volume-mute" label="Speaker" on={speaker} onToggle={() => setSpeaker((v) => !v)} />
        <DeviceToggle icon="sparkles" offIcon="sparkles-outline" label="Effects" on={effects} onToggle={() => setEffects((v) => !v)} />
      </Container>

      <Container className="pb-2 pt-6">
        <Button title="Join Meeting" onPress={() => router.replace('/meeting/room')} />
      </Container>
    </SafeAreaView>
  );
}
