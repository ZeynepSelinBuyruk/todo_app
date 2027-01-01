import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// A title that shows or hides what is under it
export default function Collapsible({ title, theme, children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TouchableOpacity
        style={styles.title}
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text style={[styles.text, { color: theme.primary }]}>
          {open ? '▾' : '▸'} {title}
        </Text>
      </TouchableOpacity>
      {open && children}
    </>
  );
}

const styles = StyleSheet.create({
  title: { paddingVertical: 10 },
  text: { fontSize: 16, fontWeight: '600' },
});
