import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Row, SectionLabel } from '@/components/common/List';
import NavHeader from '@/components/common/NavHeader';
import Toggle from '@/components/common/Toggle';

const secondary = (value: string) => (
  <Text className="font-inter text-[15px] text-label-secondary">{value}</Text>
);

export default function DataSettings() {
  const [photos, setPhotos] = useState(true);
  const [videos, setVideos] = useState(false);
  const [documents, setDocuments] = useState(false);
  const [lowData, setLowData] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <NavHeader title="Data and Storage" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-8">
        <SectionLabel>Storage</SectionLabel>
        <Row
          title="Manage storage"
          left={<Ionicons name="pie-chart-outline" size={20} color="#1D1D1F" />}
          right={secondary('1.2 GB')}
          chevron
          onPress={() => {}}
        />
        <Row title="Clear cache" subtitle="Frees 240 MB" destructive last onPress={() => {}} />

        <SectionLabel>Auto-download media</SectionLabel>
        <Row title="Photos" right={<Toggle value={photos} onChange={setPhotos} accessibilityLabel="Auto-download photos" />} />
        <Row title="Videos" right={<Toggle value={videos} onChange={setVideos} accessibilityLabel="Auto-download videos" />} />
        <Row
          title="Documents"
          last
          right={<Toggle value={documents} onChange={setDocuments} accessibilityLabel="Auto-download documents" />}
        />

        <SectionLabel>Network</SectionLabel>
        <Row
          title="Use less data for calls"
          last
          right={<Toggle value={lowData} onChange={setLowData} accessibilityLabel="Use less data for calls" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
