// src/screens/TaskScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const TaskScreen = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleAddOrUpdateTask = () => {
    if (!title || !description || !dueDate) return;

    if (editingId) {
      // Update existing task
      setTasks(prev =>
        prev.map(task =>
          task.id === editingId
            ? { ...task, title, description, dueDate }
            : task
        )
      );
      setEditingId(null);
    } else {
      // Add new task
      const newTask = {
        id: Date.now(),
        title,
        description,
        dueDate,
        status: 'open',
      };
      setTasks(prev => [...prev, newTask]);
    }

    // Clear form
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleComplete = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, status: 'complete' } : task
      )
    );
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate);
    setEditingId(task.id);
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text>{item.description}</Text>
      <Text>Due: {item.dueDate}</Text>
      <Text>Status: {item.status}</Text>
      {item.status === 'open' && (
        <Button title="Mark Complete" onPress={() => handleComplete(item.id)} />
      )}
      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={() => handleEdit(item)} style={styles.editButton}>
          <Text>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
          <Text>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {editingId ? 'Edit Task' : 'Add New Task'}
      </Text>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />
      <TextInput
        placeholder="Due Date (YYYY-MM-DD)"
        value={dueDate}
        onChangeText={setDueDate}
        style={styles.input}
      />
      <Button
        title={editingId ? 'Update Task' : 'Add Task'}
        onPress={handleAddOrUpdateTask}
      />

      <Text style={styles.heading}>Tasks</Text>
      {tasks.length === 0 ? (
        <Text style={styles.noTasks}>No tasks yet.</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default TaskScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 6,
    borderRadius: 5,
  },
  taskItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    borderRadius: 5,
  },
  taskTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
  },
  editButton: {
    backgroundColor: '#ddd',
    padding: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#f88',
    padding: 8,
    borderRadius: 4,
  },
  noTasks: {
    fontStyle: 'italic',
    marginTop: 10,
  },
});
