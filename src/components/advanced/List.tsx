import React from 'react';
import { FlatList, SectionList, FlatListProps, SectionListProps } from 'react-native';

export const List = FlatList as unknown as <T>(props: FlatListProps<T>) => React.ReactElement;
export const SectionListEx = SectionList as unknown as <T, S>(props: SectionListProps<T, S>) => React.ReactElement;


