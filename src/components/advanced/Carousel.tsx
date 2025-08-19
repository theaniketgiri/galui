import React, { useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, ViewToken } from 'react-native';

export interface CarouselProps<T> {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
  keyExtractor?: (item: T, index: number) => string;
  horizontal?: boolean;
  onIndexChange?: (index: number) => void;
}

export function Carousel<T>({ data, renderItem, keyExtractor, horizontal = true, onIndexChange }: CarouselProps<T>) {
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems?: Array<ViewToken> }) => {
    const idx = viewableItems?.[0]?.index ?? 0;
    if (onIndexChange) onIndexChange(idx);
  });
  return (
    <FlatList
      horizontal={horizontal}
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      data={data}
      renderItem={renderItem as any}
      keyExtractor={keyExtractor as any}
      onViewableItemsChanged={onViewableItemsChanged.current as any}
      viewabilityConfig={viewConfigRef.current}
    />
  );
}


