
import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface EmptyListProps {
  onAddItem: () => void;
}

export default function EmptyList({ onAddItem }: EmptyListProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/empty-state.png')}
        style={styles.image}
        resizeMode="contain"
        accessibilityLabel="Illustration of an empty shopping bag"
      />

      <Text style={styles.title}>
        Your shopping list is empty
      </Text>

      <Text style={styles.message}>
        Add your first shopping item to get started.
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddItem}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>
          + Add Item
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FBFAF6',
  },

  image: {
    width: '100%',
    height: 210,
    marginBottom: 12,
  },

  title: {
    fontSize: 23,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#153D30',
    textAlign: 'center',
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    color: '#829087',
    textAlign: 'center',
    lineHeight: 22,
  },

  addButton: {
    backgroundColor: '#153D30',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 12,
    marginTop: 25,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
