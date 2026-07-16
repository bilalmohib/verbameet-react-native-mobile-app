import { Stack } from 'expo-router';

export default function MeetingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="lobby" />
      <Stack.Screen name="room" />
      <Stack.Screen name="participants" options={{ presentation: 'modal' }} />
      <Stack.Screen name="details" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
