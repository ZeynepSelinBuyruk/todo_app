import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// A row of options where one is selected
export default function ChipRow({ options, value, onChange, theme }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <TouchableOpacity
            key={option}
            onPress={() => onChange(option)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            style={[
              styles.chip,
              {
                borderColor: theme.border,
                backgroundColor: selected ? theme.primary : 'transparent',
              },
            ]}
          >
            <Text style={[styles.text, { color: selected ? '#fff' : theme.text }]}>{option}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 10 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 16,
  },
  text: { fontSize: 13, fontWeight: '600' },
});
