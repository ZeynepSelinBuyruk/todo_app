import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ChipRow from './src/components/ChipRow';
import Collapsible from './src/components/Collapsible';
import EditTaskModal from './src/components/EditTaskModal';
import TaskFields from './src/components/TaskFields';
import TaskItem from './src/components/TaskItem';
import { shared } from './src/styles';
import {
  allCategories,
  categories,
  checkTask,
  createTask,
  defaultCategory,
  defaultPriority,
  filterByCategory,
  filterByStatus,
  removeTask,
  searchTasks,
  sortOrders,
  sortTasks,
  statuses,
  toggleTask,
  updateTask,
} from './src/tasks';
import { darkTheme, lightTheme } from './src/theme';

const STORAGE_KEY = '@todo_tasks';
const THEME_KEY = '@todo_theme';
const emptyTask = {
  title: '',
  description: '',
  category: defaultCategory,
  priority: defaultPriority,
  dueDate: '',
  repeat: 'Never',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [newTask, setNewTask] = useState(emptyTask);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(allCategories);
  const [status, setStatus] = useState('All');
  const [dark, setDark] = useState(false);
  const [sortOrder, setSortOrder] = useState(sortOrders[0]);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    loadTasks();
    AsyncStorage.getItem(THEME_KEY)
      .then((stored) => setDark(stored === 'dark'))
      .catch((e) => console.error('Theme load error:', e));
  }, []);

  useEffect(() => {
    if (!loaded) return; // do not overwrite saved tasks before they are read
    const saveToStorage = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.error('Save error:', e);
      }
    };
    saveToStorage();
  }, [tasks, loaded]);

  const changeTheme = (value) => {
    setDark(value);
    AsyncStorage.setItem(THEME_KEY, value ? 'dark' : 'light').catch((e) =>
      console.error('Theme save error:', e)
    );
  };

  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setTasks(JSON.parse(stored));
      setLoaded(true);
    } catch (e) {
      console.error('Load error:', e);
      Alert.alert('Error', 'Saved tasks could not be read. New changes will not be saved.');
    }
  };

  const canSave = (values) => {
    const problem = checkTask(values);
    if (problem) Alert.alert('Error', problem);
    return !problem;
  };

  const addTask = () => {
    if (!canSave(newTask)) return;
    setTasks([createTask(newTask), ...tasks]);
    setNewTask(emptyTask);
  };

  const deleteTask = (id) => {
    Alert.alert('Delete', 'Remove task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        onPress: () => setTasks(removeTask(tasks, id)),
        style: 'destructive',
      },
    ]);
  };

  const deleteCompleted = () => {
    Alert.alert('Delete', `Remove completed tasks (${completedCount})?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        onPress: () => setTasks(filterByStatus(tasks, 'Active')),
        style: 'destructive',
      },
    ]);
  };

  const saveEdit = (values) => {
    if (!canSave(values)) return;
    setTasks(updateTask(tasks, editingTask.id, values));
    setEditingTask(null);
  };

  const clearFilters = () => {
    setSearch('');
    setStatus('All');
    setCategoryFilter(allCategories);
  };

  const filtered = filterByCategory(
    filterByStatus(searchTasks(tasks, search), status),
    categoryFilter
  );
  const filtering =
    search !== '' || status !== 'All' || categoryFilter !== allCategories;

  // The title tells which filters are on, also when they are hidden
  const activeFilters = [status, categoryFilter].filter(
    (option) => option !== 'All' && option !== allCategories
  );
  const filterTitle = ['Filter and sort', ...activeFilters].join(' · ');

  const activeCount = filterByStatus(tasks, 'Active').length;
  const completedCount = tasks.length - activeCount;

  const theme = dark ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>My Tasks</Text>
          <Text style={{ color: theme.textSecondary }}>
            {activeCount === 1 ? '1 task left' : `${activeCount} tasks left`}
          </Text>
        </View>
        <Switch
          value={dark}
          onValueChange={changeTheme}
          accessibilityLabel="Dark mode"
          trackColor={{ false: '#ccc', true: theme.primary }}
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <FlatList
          ListHeaderComponent={
            <>
              <TextInput
                style={[
                  shared.input,
                  {
                    backgroundColor: theme.inputBackground,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholder="Search..."
                accessibilityLabel="Search tasks"
                placeholderTextColor={theme.textSecondary}
                value={search}
                onChangeText={setSearch}
              />
              <Collapsible title="New task" theme={theme}>
                <TaskFields values={newTask} onChange={setNewTask} theme={theme} />
                <TouchableOpacity
                  style={[shared.button, { backgroundColor: theme.primary }]}
                  onPress={addTask}
                >
                  <Text style={shared.buttonText}>Add Task</Text>
                </TouchableOpacity>
              </Collapsible>
              <Collapsible title={filterTitle} theme={theme}>
                <ChipRow options={statuses} value={status} onChange={setStatus} theme={theme} />
                <ChipRow
                  options={[allCategories, ...categories]}
                  value={categoryFilter}
                  onChange={setCategoryFilter}
                  theme={theme}
                />
                <ChipRow
                  options={sortOrders}
                  value={sortOrder}
                  onChange={setSortOrder}
                  theme={theme}
                />
              </Collapsible>
            </>
          }
          keyboardShouldPersistTaps="handled"
          data={sortTasks(filtered, sortOrder)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              theme={theme}
              onToggle={() => setTasks(toggleTask(tasks, item.id))}
              onEdit={() => setEditingTask(item)}
              onDelete={() => deleteTask(item.id)}
            />
          )}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 15, paddingVertical: 10 }}
          ListFooterComponent={
            completedCount > 0 && (
              <TouchableOpacity style={styles.clear} onPress={deleteCompleted}>
                <Text style={{ color: theme.deleteButton, fontWeight: '600' }}>
                  Delete completed tasks ({completedCount})
                </Text>
              </TouchableOpacity>
            )
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={{ color: theme.textSecondary }}>
                {filtering ? 'No tasks found' : 'No tasks yet'}
              </Text>
              {filtering && (
                <TouchableOpacity onPress={clearFilters} accessibilityRole="button">
                  <Text style={{ color: theme.primary, fontWeight: '600' }}>Show all tasks</Text>
                </TouchableOpacity>
              )}
            </View>
          }
        />
      </KeyboardAvoidingView>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          theme={theme}
          onSave={saveEdit}
          onClose={() => setEditingTask(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 14 },
  empty: { alignItems: 'center', marginTop: 20, gap: 10 },
  clear: { alignItems: 'center', padding: 12 },
});
