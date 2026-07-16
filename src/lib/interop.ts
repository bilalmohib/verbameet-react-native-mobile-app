import { cssInterop, remapProps } from 'nativewind';
import { SectionList } from 'react-native';
import Animated from 'react-native-reanimated';

/**
 * css-interop only rewrites JSX for components registered in its interop map
 * (see wrap-jsx: `interopComponents.get(type) ?? type`). Its built-in list
 * covers View/Text/Pressable/ScrollView/FlatList but not these, so `className`
 * on them would be dropped silently. Registered once, imported from the root
 * layout before any screen renders.
 */

remapProps(SectionList, {
  className: 'style',
  contentContainerClassName: 'contentContainerStyle',
  ListHeaderComponentClassName: 'ListHeaderComponentStyle',
  ListFooterComponentClassName: 'ListFooterComponentStyle',
});

cssInterop(Animated.View, { className: 'style' });
cssInterop(Animated.Text, { className: 'style' });
cssInterop(Animated.Image, { className: 'style' });
cssInterop(Animated.ScrollView, {
  className: 'style',
  contentContainerClassName: 'contentContainerStyle',
});
