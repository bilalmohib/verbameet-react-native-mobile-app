import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { participants } from '@/data/mock';

export default function Participants() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <Container className="h-12 flex-row items-center justify-between border-b border-separator/60">
        <Text className="font-inter-semibold text-[17px] text-label">
          Participants ({participants.length})
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={12}
          onPress={() => router.back()}
          className="active:opacity-50">
          <Ionicons name="close" size={22} color="#1D1D1F" />
        </Pressable>
      </Container>

      <FlatList
        data={participants}
        keyExtractor={(p) => p.id}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pt-2"
        renderItem={({ item }) => (
          <Container className="flex-row items-center gap-3 py-2.5">
            <Avatar name={item.name} photo={item.photo} tint={item.tint} size="md" />

            <View className="flex-1 gap-0.5">
              <Text className="font-inter-semibold text-[15px] text-label" numberOfLines={1}>
                {item.name}
                {item.you ? ' (You)' : ''}
              </Text>
              {item.role ? (
                <Text className="font-inter text-[12px] text-label-secondary">{item.role}</Text>
              ) : null}
            </View>

            <View className="flex-row items-center gap-4">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={item.muted ? `Unmute ${item.name}` : `Mute ${item.name}`}
                hitSlop={8}
                className="active:opacity-50">
                <Ionicons
                  name={item.muted ? 'mic-off' : 'mic'}
                  size={17}
                  color={item.muted ? '#6E6E73' : '#1D1D1F'}
                />
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Camera for ${item.name}`}
                hitSlop={8}
                className="active:opacity-50">
                <Ionicons
                  name={item.cameraOff ? 'videocam-off' : 'videocam'}
                  size={17}
                  color={item.cameraOff ? '#6E6E73' : '#1D1D1F'}
                />
              </Pressable>
            </View>
          </Container>
        )}
      />

      <Container className="pb-2 pt-3">
        <Button
          variant="outline"
          title="Invite People"
          leftIcon={<Ionicons name="link-outline" size={16} color="#1D1D1F" />}
          onPress={() => router.push('/add-contact')}
        />
      </Container>
    </SafeAreaView>
  );
}
