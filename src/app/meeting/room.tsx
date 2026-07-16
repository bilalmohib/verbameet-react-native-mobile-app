import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import SharedScreen from '@/components/meeting/SharedScreen';
import { meeting, participants, type Participant } from '@/data/mock';
import { cn } from '@/lib/utils';

type IconName = keyof typeof Ionicons.glyphMap;

function VideoTile({ participant, compact = false }: { participant: Participant; compact?: boolean }) {
  return (
    <View className={cn('overflow-hidden rounded-card bg-[#2C2C2E]', compact ? 'h-16 w-24' : 'flex-1')}>
      <Image source={{ uri: participant.photo }} style={{ flex: 1 }} contentFit="cover" transition={160} />

      <View className="absolute inset-x-0 bottom-0 flex-row items-center justify-between px-2 py-1.5">
        <Text
          className={cn('flex-1 font-inter-medium text-white', compact ? 'text-[9px]' : 'text-[12px]')}
          numberOfLines={1}>
          {participant.you ? 'You' : participant.name}
        </Text>
        {participant.muted ? (
          <Ionicons name="mic-off" size={compact ? 9 : 12} color="#FFFFFF" />
        ) : (
          <View className={cn('rounded-full bg-success', compact ? 'h-1.5 w-1.5' : 'h-2 w-2')} />
        )}
      </View>
    </View>
  );
}

function Control({
  icon,
  label,
  onPress,
  variant = 'default',
}: {
  icon: IconName;
  label: string;
  onPress?: () => void;
  variant?: 'default' | 'active' | 'danger';
}) {
  return (
    <View className="items-center gap-1.5">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        className={cn(
          'h-12 w-12 items-center justify-center rounded-full active:opacity-70',
          variant === 'danger' ? 'bg-error' : variant === 'active' ? 'bg-success' : 'bg-[#2C2C2E]'
        )}>
        <Ionicons name={icon} size={20} color="#FFFFFF" />
      </Pressable>
      <Text className="font-inter text-[10px] text-white/70">{label}</Text>
    </View>
  );
}

export default function Room() {
  const router = useRouter();
  const [sharing, setSharing] = useState(false);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);

  return (
    <View className="flex-1 bg-black">
      <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
        <View className="flex-row items-center justify-between px-5 py-2">
          <View className="flex-1">
            <Text className="font-inter-semibold text-[14px] text-white" numberOfLines={1}>
              {meeting.title}
            </Text>
            <Text className="font-inter text-[11px] text-white/60">{meeting.elapsed}</Text>
          </View>

          <View className="flex-row items-center gap-5">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Participants"
              hitSlop={8}
              onPress={() => router.push('/meeting/participants')}
              className="active:opacity-50">
              <Ionicons name="people-outline" size={20} color="#FFFFFF" />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Meeting chat"
              hitSlop={8}
              onPress={() => router.push('/meeting/details')}
              className="active:opacity-50">
              <Ionicons name="chatbubble-outline" size={19} color="#FFFFFF" />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={sharing ? 'Switch to grid view' : 'Switch to screen share'}
              hitSlop={8}
              onPress={() => setSharing((s) => !s)}
              className="active:opacity-50">
              <Ionicons name={sharing ? 'grid-outline' : 'copy-outline'} size={19} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {sharing ? (
          <Animated.View entering={FadeIn.duration(220)} className="flex-1 gap-2 px-3 pb-2">
            <SharedScreen />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
              {participants.map((p) => (
                <VideoTile key={p.id} participant={p} compact />
              ))}
            </ScrollView>
          </Animated.View>
        ) : (
          <Animated.View
            entering={FadeIn.duration(220)}
            layout={LinearTransition}
            className="flex-1 gap-2 px-3 pb-2">
            <View className="flex-1 flex-row gap-2">
              <VideoTile participant={participants[0]} />
              <VideoTile participant={participants[1]} />
            </View>
            <View className="flex-1 flex-row gap-2">
              <VideoTile participant={participants[2]} />
              <VideoTile participant={participants[3]} />
            </View>
          </Animated.View>
        )}

        <View className="flex-row items-start justify-around px-4 pb-2 pt-3">
          <Control
            icon={muted ? 'mic-off' : 'mic'}
            label="Mic"
            variant={muted ? 'danger' : 'default'}
            onPress={() => setMuted((m) => !m)}
          />
          <Control
            icon={cameraOff ? 'videocam-off' : 'videocam'}
            label="Camera"
            variant={cameraOff ? 'danger' : 'default'}
            onPress={() => setCameraOff((c) => !c)}
          />
          <Control
            icon={sharing ? 'stop-circle-outline' : 'tv-outline'}
            label={sharing ? 'Stop Share' : 'Share'}
            variant={sharing ? 'active' : 'default'}
            onPress={() => setSharing((s) => !s)}
          />
          <Control icon="ellipsis-horizontal" label="More" />
          <Control icon="call" label="Leave" variant="danger" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    </View>
  );
}
