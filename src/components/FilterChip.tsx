
import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected ? styles.selectedChip : styles.unselectedChip,
      ]}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          selected ? styles.selectedLabel : styles.unselectedLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 38,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  selectedChip: {
    backgroundColor: '#708B72',
    borderColor: '#708B72',
  },
  unselectedChip: {
    backgroundColor: '#F1F5F0',
    borderColor: '#D8E3DB',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    includeFontPadding: false,
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
  unselectedLabel: {
    color: '#526653',
  },
});
