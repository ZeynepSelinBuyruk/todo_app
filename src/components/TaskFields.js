import React from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import ChipRow from './ChipRow';
import DatePicker from './DatePicker';
import { shared } from '../styles';
import { categories, priorities } from '../tasks';

// The inputs of a task, used for adding and for editing
export default function TaskFields({ values, onChange, theme }) {
  const inputStyle = [
    shared.input,
    {
      backgroundColor: theme.inputBackground,
      color: theme.text,
      borderColor: theme.border,
    },
  ];

  return (
    <>
      <TextInput
        style={inputStyle}
        placeholder="Task..."
        accessibilityLabel="Title"
        placeholderTextColor={theme.textSecondary}
        value={values.title}
        onChangeText={(title) => onChange({ ...values, title })}
      />
      <TextInput
        style={[inputStyle, styles.description]}
        placeholder="Description..."
        accessibilityLabel="Description"
        placeholderTextColor={theme.textSecondary}
        value={values.description}
        onChangeText={(description) => onChange({ ...values, description })}
        multiline
      />
      <DatePicker
        value={values.dueDate}
        onChange={(dueDate) => onChange({ ...values, dueDate })}
        theme={theme}
      />
      <Text style={[styles.label, { color: theme.text }]}>Category</Text>
      <ChipRow
        options={categories}
        value={values.category}
        onChange={(category) => onChange({ ...values, category })}
        theme={theme}
      />
      <Text style={[styles.label, { color: theme.text }]}>Priority</Text>
      <ChipRow
        options={priorities}
        value={values.priority}
        onChange={(priority) => onChange({ ...values, priority })}
        theme={theme}
      />
    </>
  );
}

const styles = StyleSheet.create({
  description: { height: 60, textAlignVertical: 'top' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
});
