// src/components/AuthProviders.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AuthProviders() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Or continue with social login (Google/Facebook)</Text>
      {/* Add your actual social buttons here later */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    alignItems: 'center',
  },
  text: {
    color: '#6B7280',
    fontSize: 14,
  },
});
