import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Container from '@/components/common/Container';
import { Row } from '@/components/common/List';
import { meeting, participants } from '@/data/mock';

type IconName = keyof typeof Ionicons.glyphMap;

const ACTIONS: { icon: IconName; label: string }[] = [
  { icon: 'link-outline', label: 'Copy Link' },
  { icon: 'share-outline', label: 'Share Link' },
  { icon: 'calendar-outline', label: 'Add to Calendar' },
  { icon: 'lock-closed-outline', label: 'Lock Meeting' },
];

export default function MeetingDetails() {
  const router = useRouter();

  const rows = [
    { icon: 'people-outline' as IconName, title: 'Participants', value: `${participants.length} people` },
    { icon: 'time-outline' as IconName, title: 'Start Time', value: meeting.startTime },
    { icon: 'hourglass-outline' as IconName, title: 'Duration', value: meeting.duration },
    { icon: 'chatbubble-outline' as IconName, title: 'Chat', value: 'Open in Chat' },
    { icon: 'recording-outline' as IconName, title: 'Recordings', value: `${meeting.recordings} recording` },
    { icon: 'settings-outline' as IconName, title: 'Meeting Settings', value: 'Manage permissions' },
  ];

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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-6">
        <Container className="items-center gap-1.5 pt-2">
          <Text className="font-inter-semibold text-[18px] text-label">{meeting.title}</Text>
          <Text className="font-inter text-[12px] text-label-secondary">Meeting ID: {meeting.id}</Text>
        </Container>

        <Container className="flex-row justify-around pt-7">
          {ACTIONS.map((a) => (
            <View key={a.label} className="items-center gap-2">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={a.label}
                className="h-12 w-12 items-center justify-center rounded-full bg-surface-grouped active:opacity-70">
                <Ionicons name={a.icon} size={19} color="#1D1D1F" />
              </Pressable>
              <Text className="max-w-[64px] text-center font-inter text-[10px] text-label-secondary">
                {a.label}
              </Text>
            </View>
          ))}
        </Container>

        <View className="pt-6">
          {rows.map((r, i) => (
            <Row
              key={r.title}
              title={r.title}
              chevron
              last={i === rows.length - 1}
              left={<Ionicons name={r.icon} size={19} color="#1D1D1F" />}
              right={<Text className="font-inter text-[13px] text-label-secondary">{r.value}</Text>}
              onPress={() => {}}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
