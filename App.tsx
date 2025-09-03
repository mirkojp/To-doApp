import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  Pressable,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStyles } from './styles/useStyles';
import TaskItem from './components/TaskItem';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

type Filter = 'All' | 'Active' | 'Completed';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [filter, setFilter] = useState<Filter>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const styles = useStyles();

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  };

  const addTask = () => {
    const trimmedText = inputText.trim();
    if (!trimmedText) {
      Alert.alert('Error', 'Task cannot be empty');
      return;
    }
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTasks([
      ...tasks,
      { id: Date.now().toString(), title: trimmedText, completed: false },
    ]);
    setInputText('');
  };

  const toggleTask = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setTasks(tasks.filter((task) => task.id !== id));
        },
      },
    ]);
  };

  const startEditing = (id: string) => {
    setEditingId(id);
  };

  const updateTask = (id: string, newTitle: string) => {
    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) {
      Alert.alert('Error', 'Task cannot be empty');
      return;
    }
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: trimmedTitle } : task
      )
    );
    setEditingId(null);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.header}>To-Do App</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Add a new task"
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>
      <View style={styles.filterContainer}>
        {(['All', 'Active', 'Completed'] as Filter[]).map((f) => (
          <Pressable
            key={f}
            style={({ pressed }) => [
              styles.filterButton,
              filter === f && styles.filterButtonActive,
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => setFilter(f)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === f && styles.filterButtonTextActive,
              ]}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.summary}>
        {totalTasks} tasks, {completedTasks} completed
      </Text>
      <FlatList
        data={filteredTasks}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onStartEditing={startEditing}
            onUpdate={updateTask}
            isEditing={editingId === item.id}
          />
        )}
        keyExtractor={(item) => item.id}
        style={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks</Text>}
      />
    </View>
  );
};

export default App;