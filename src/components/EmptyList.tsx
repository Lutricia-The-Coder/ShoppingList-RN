
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyList() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your shopping list is empty</Text>

      <Text style={styles.message}>
        Add your first shopping item to get started.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  message: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },
});
