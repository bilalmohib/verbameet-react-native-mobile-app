import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import type { BottomTabBarProps } from "expo-router/tabs";
import { Platform, Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "@/lib/utils";

type IconName = keyof typeof Ionicons.glyphMap;

const TABS: Record<
  string,
  { active: IconName; inactive: IconName; label: string; size?: number }
> = {
  index: {
    active: "chatbubble",
    inactive: "chatbubble-outline",
    label: "Chats",
  },
  calls: { active: "call", inactive: "call-outline", label: "Calls" },
  // The two-person glyph carries more visual mass than the single-glyph
  // icons, so render it a touch smaller to keep the row optically even.
  contacts: {
    active: "people",
    inactive: "people-outline",
    label: "Contacts",
    size: 20,
  },
  activity: {
    active: "notifications",
    inactive: "notifications-outline",
    label: "Activity",
  },
  settings: {
    active: "settings",
    inactive: "settings-outline",
    label: "Settings",
  },
};

function TabItem({
  routeName,
  focused,
  onPress,
}: {
  routeName: string;
  focused: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const tab = TABS[routeName];

  if (!tab) return null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={tab.label}
      className="py-1"
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
      onPressIn={() => {
        scale.value = withSpring(0.9, {
          damping: 18,
          stiffness: 420,
          mass: 0.3,
        });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 14, stiffness: 300, mass: 0.3 });
      }}
      onPress={() => {
        if (Platform.OS !== "web") Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
    >
      <Animated.View className="items-center gap-1" style={style}>
        {/* Fixed-height box so per-icon size tweaks don't shift the label baseline. */}
        <View className="h-[22px] items-center justify-center">
          <Ionicons
            name={focused ? tab.active : tab.inactive}
            size={tab.size ?? 22}
            color={focused ? "#007AFF" : "#6E6E73"}
          />
        </View>
        <Text
          className={cn(
            "text-[10px]",
            focused
              ? "font-inter-semibold text-accent"
              : "font-inter-medium text-label-secondary",
          )}
        >
          {tab.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="w-full flex-row items-stretch border-t border-separator bg-surface pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        return (
          <TabItem
            key={route.key}
            routeName={route.name}
            focused={focused}
            onPress={() => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented)
                navigation.navigate(route.name);
            }}
          />
        );
      })}
    </View>
  );
}
