import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TaskFields from './TaskFields';
import { shared } from '../styles';
import { defaultCategory, defaultPriority } from '../tasks';

export default function EditTaskModal({ task, theme, onSave, onClose }) {
  const [values, setValues] = useState({
    title: task.title,
    description: task.description,
    category: task.category || defaultCategory,
    priority: task.priority || defaultPriority,
    dueDate: task.dueDate || '',
    repeat: task.repeat || 'Never',
  });

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.title, { color: theme.text }]}>Edit Task</Text>
          <ScrollView keyboardShouldPersistTaps="handled">
            <TaskFields values={values} onChange={setValues} theme={theme} />
          </ScrollView>
          <View style={styles.buttons}>
            <TouchableOpacity
              style={[shared.button, { backgroundColor: theme.textSecondary, flex: 1 }]}
              onPress={onClose}
            >
              <Text style={shared.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[shared.button, { backgroundColor: theme.primary, flex: 1 }]}
              onPress={() => onSave(values)}
            >
              <Text style={shared.buttonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: { width: '85%', maxHeight: '90%', borderRadius: 12, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 10 },
});
