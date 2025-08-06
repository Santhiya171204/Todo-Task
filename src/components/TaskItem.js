// components/TaskItem.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TaskItem = ({ task, onToggleStatus, onDelete, onEdit }) => {
  return (
    <View style={styles.taskContainer}>
      <TouchableOpacity onPress={() => onToggleStatus(task.id)} style={styles.taskInfo}>
        <Text style={[styles.title, task.status === 'complete' && styles.completed]}>
          {task.title}
        </Text>
        <Text style={styles.description}>{task.description}</Text>
        <Text style={styles.dueDate}>Due: {task.dueDate}</Text>
        <Text style={styles.status}>
          Status: {task.status === 'complete' ? '✅ Complete' : '🕒 Open'}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(task)} style={styles.button}>
          <Text style={styles.buttonText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.button}>
          <Text style={styles.buttonText}>🗑 Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  taskContainer: {
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#f0f8ff',
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#2196f3',
  },
  taskInfo: {
    paddingBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  description: {
    fontSize: 14,
    marginTop: 4,
  },
  dueDate: {
    fontSize: 12,
    color: '#555',
    marginTop: 2,
  },
  status: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default TaskItem;
