
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface AddItemFormProps {
  onAddItem: (name: string, quantity: number) => void;
}

export default function AddItemForm({
  onAddItem,
}: AddItemFormProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');

  const handleAddItem = () => {
    const trimmedName = name.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      setError('Please enter an item name.');
      return;
    }

    if (
      !quantity.trim() ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity <= 0
    ) {
      setError('Please enter a valid quantity.');
      return;
    }

    onAddItem(trimmedName, parsedQuantity);

    setName('');
    setQuantity('1');
    setError('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Shopping Item</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter item name"
        value={name}
        onChangeText={setName}
        accessibilityLabel="Shopping item name"
      />

      <TextInput
        style={styles.input}
        placeholder="Enter quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
        accessibilityLabel="Shopping item quantity"
      />

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddItem}
        accessibilityRole="button"
        accessibilityLabel="Add shopping item"
      >
        <Text style={styles.buttonText}>Add Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },

  error: {
    color: 'red',
    marginBottom: 10,
    fontSize: 14,
  },

  button: {
    backgroundColor: '#2878D0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
