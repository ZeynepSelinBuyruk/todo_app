import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from './src/components/TaskItem';
import {
  categories,
  createTask,
  defaultCategory,
  removeTask,
  searchTasks,
  toggleTask,
  updateTask,
} from './src/tasks';
import { darkTheme, lightTheme } from './src/theme';

const STORAGE_KEY = '@todo_tasks';
const THEME_KEY = '@todo_theme';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [search, setSearch] = useState('');
  const [dark, setDark] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [category, setCategory] = useState(defaultCategory);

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

  const addTask = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Enter a title');
      return;
    }
    setTasks([createTask({ title, description, category }), ...tasks]);
    setTitle('');
    setDescription('');
    setCategory(defaultCategory);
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

  const editTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setCategory(task.category || defaultCategory);
    setModalVisible(true);
  };

  const closeEdit = () => {
    setModalVisible(false);
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setCategory(defaultCategory);
  };

  const saveEdit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Enter a title');
      return;
    }
    setTasks(updateTask(tasks, editingTask.id, { title, description, category }));
    closeEdit();
  };

  const filtered = searchTasks(tasks, search);

  const theme = dark ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.headerBackground }]}>
        <Text style={[styles.title, { color: theme.text }]}>My Tasks</Text>
        <Switch
          value={dark}
          onValueChange={changeTheme}
          trackColor={{ false: '#ccc', true: theme.primary }}
        />
      </View>

      <View style={{ paddingHorizontal: 15, paddingTop: 10 }}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBackground,
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
          placeholder="Search..."
          placeholderTextColor={theme.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ paddingHorizontal: 15, paddingVertical: 10 }}
      >
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBackground,
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
          placeholder="Task..."
          placeholderTextColor={theme.textSecondary}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBackground,
              color: theme.text,
              borderColor: theme.border,
              height: 60,
              textAlignVertical: 'top',
            },
          ]}
          placeholder="Description..."
          placeholderTextColor={theme.textSecondary}
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <Text style={[styles.categoryLabel, { color: theme.text }]}>Category</Text>
        <View style={styles.categoryRow}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.categoryChip,
                {
                  borderColor: theme.border,
                  backgroundColor: category === item ? theme.primary : 'transparent',
                },
              ]}
            >
              <Text
                style={{
                  color: category === item ? '#fff' : theme.text,
                  fontSize: 13,
                  fontWeight: '600',
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>Add Task</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            theme={theme}
            onToggle={() => setTasks(toggleTask(tasks, item.id))}
            onEdit={() => editTask(item)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
        style={{ flex: 1, paddingHorizontal: 15, paddingVertical: 10 }}
        ListEmptyComponent={
          <Text style={[{ textAlign: 'center', marginTop: 20 }, { color: theme.textSecondary }]}>
            {search ? 'No tasks found' : 'No tasks yet'}
          </Text>
        }
      />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeEdit}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modal, { backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Edit Task</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.border,
                },
              ]}
              value={title}
              onChangeText={setTitle}
              placeholder="Title"
              placeholderTextColor={theme.textSecondary}
            />
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.border,
                  height: 60,
                  textAlignVertical: 'top',
                },
              ]}
              value={description}
              onChangeText={setDescription}
              placeholder="Description"
              placeholderTextColor={theme.textSecondary}
              multiline
            />
            <Text style={[styles.categoryLabel, { color: theme.text }]}>Category</Text>
            <View style={styles.categoryRow}>
              {categories.map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.categoryChip,
                    {
                      borderColor: theme.border,
                      backgroundColor: category === item ? theme.primary : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: category === item ? '#fff' : theme.text,
                      fontSize: 13,
                      fontWeight: '600',
                    }}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.textSecondary, flex: 1 },
                ]}
                onPress={closeEdit}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.primary, flex: 1 }]}
                onPress={saveEdit}
              >
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  input: {
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  categoryLabel: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  categoryRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 10 },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 16,
  },
  button: {
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: { width: '85%', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
});
