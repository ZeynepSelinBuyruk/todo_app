import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { defaultCategory, defaultPriority, isOverdue } from '../tasks';

export default function TaskItem({ task, theme, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task);

  return (
    <View
      style={[
        styles.taskItem,
        { backgroundColor: theme.cardBackground },
      ]}
    >
      <TouchableOpacity
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={task.title}
        style={styles.checkbox}
      >
        <View
          style={[
            styles.checkboxInner,
            { borderColor: theme.border },
            task.completed && {
              backgroundColor: theme.primary,
              borderColor: theme.primary,
            },
          ]}
        >
          {task.completed && <Text style={{ color: '#fff' }}>✓</Text>}
        </View>
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.taskTitle,
            { color: theme.text },
            task.completed && { textDecorationLine: 'line-through', opacity: 0.6 },
          ]}
        >
          {task.title}
        </Text>
        <View
          style={[
            styles.categoryTag,
            {
              backgroundColor: theme.inputBackground,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={{ color: theme.textSecondary, fontSize: 12 }}>
            {task.category || defaultCategory}
            {(task.priority || defaultPriority) !== defaultPriority && ` · ${task.priority} priority`}
          </Text>
        </View>
        {task.dueDate ? (
          <Text
            style={{
              color: overdue ? theme.deleteButton : theme.textSecondary,
              fontSize: 13,
              marginTop: 4,
            }}
          >
            {overdue ? 'Overdue since' : 'Due'} {task.dueDate}
            {task.repeat && task.repeat !== 'Never' && ` · ${task.repeat.toLowerCase()}`}
          </Text>
        ) : null}
        {task.description ? (
          <Text
            style={[
              { color: theme.textSecondary, fontSize: 13, marginTop: 4 },
              task.completed && { textDecorationLine: 'line-through', opacity: 0.6 },
            ]}
          >
            {task.description}
          </Text>
        ) : null}
      </View>

      <View style={{ flexDirection: 'row', gap: 6 }}>
        <TouchableOpacity
          onPress={onEdit}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${task.title}`}
          style={[styles.action, { backgroundColor: theme.editButton }]}
        >
          <Text style={{ color: '#fff', fontSize: 11 }}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${task.title}`}
          style={[styles.action, { backgroundColor: theme.deleteButton }]}
        >
          <Text style={{ color: '#fff', fontSize: 11 }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 6,
  },
  taskItem: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkbox: { marginRight: 10 },
  checkboxInner: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskTitle: { fontSize: 16, fontWeight: '500' },
  action: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 5 },
});
