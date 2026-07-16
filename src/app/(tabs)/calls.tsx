import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Container from '@/components/common/Container';
import { Heading2 } from '@/components/Typography';
import { callHistory, getContact, type CallRecord } from '@/data/mock';
import { cn } from '@/lib/utils';

const DIRECTION = {
  incoming: { icon: 'arrow-down-outline', label: 'Incoming' },
  outgoing: { icon: 'arrow-up-outline', label: 'Outgoing' },
  missed: { icon: 'close-outline', label: 'Missed' },
} as const;

function CallRow({ record }: { record: CallRecord }) {
  const router = useRouter();
  const contact = getContact(record.contactId);
  const meta = DIRECTION[record.direction];
  const missed = record.direction === 'missed';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${meta.label} call with ${contact.name}`}
      onPress={() => router.push('/meeting/lobby')}
      className="active:bg-surface-grouped">
      <Container className="flex-row items-center gap-3 py-2">
        <Avatar name={contact.name} photo={contact.photo} tint={contact.tint} size="md" />

        <View className="min-h-[52px] flex-1 flex-row items-center gap-3 border-b border-separator/60">
          <View className="flex-1 gap-0.5">
            <Text
              className={cn('font-inter-semibold text-[16px]', missed ? 'text-error' : 'text-label')}
              numberOfLines={1}>
              {contact.name}
            </Text>
            <View className="flex-row items-center gap-1">
              <Ionicons name={meta.icon} size={12} color={missed ? '#FF3B30' : '#6E6E73'} />
              <Text className="font-inter text-[13px] text-label-secondary">{record.time}</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Call ${contact.name} back`}
            hitSlop={8}
            onPress={() => router.push('/meeting/lobby')}
            className="active:opacity-50">
            <Ionicons name={record.video ? 'videocam-outline' : 'call-outline'} size={20} color="#007AFF" />
          </Pressable>
        </View>
      </Container>
    </Pressable>
  );
}

export default function Calls() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <Container className="h-11 flex-row items-center justify-between">
        <Heading2>Calls</Heading2>
      </Container>

      <FlatList
        data={callHistory}
        keyExtractor={(c) => c.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-4 pt-2"
        renderItem={({ item }) => <CallRow record={item} />}
      />
    </SafeAreaView>
  );
}
