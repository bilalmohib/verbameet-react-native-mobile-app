import { Text, View } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';

const POINTS = [12, 28, 22, 40, 34, 52, 46, 68, 60, 74, 86];
const STATS = [
  { label: 'Tasks Completed', value: '64%' },
  { label: 'In Progress', value: '24%' },
  { label: 'Behind', value: '12%' },
  { label: 'Total Tasks', value: '128' },
];

/** Stand-in for a shared participant screen. */
export default function SharedScreen() {
  const path = POINTS.map((y, i) => `${(i / (POINTS.length - 1)) * 100},${100 - y}`).join(' ');

  return (
    <View className="flex-1 justify-center gap-4 rounded-card bg-white p-4">
      <Text className="font-inter-semibold text-[16px] text-label">Q2 Project Update</Text>

      <View className="h-32">
        <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <Polyline
            points={path}
            fill="none"
            stroke="#007AFF"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Svg>
      </View>

      <View className="flex-row gap-2">
        {STATS.map((s) => (
          <View key={s.label} className="flex-1 gap-1 rounded-field bg-surface-grouped p-2">
            <Text className="font-inter text-[8px] text-label-secondary" numberOfLines={2}>
              {s.label}
            </Text>
            <Text className="font-inter-bold text-[15px] text-label">{s.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
