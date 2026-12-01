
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
  onCancel: () => void;
}

export default function AddItemForm({
  onAddItem,
  onCancel,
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

      <Text style={styles.eyebrow}>
        ADD SOMETHING
      </Text>

      <Text style={styles.heading}>
        What do you need?
      </Text>

      <TextInput
        style={styles.nameInput}
        placeholder="e.g. Fresh tomatoes"
        placeholderTextColor="#9A9A95"
        value={name}
        onChangeText={setName}
        accessibilityLabel="Shopping item name"
      />

      <View style={styles.actionRow}>

        <TextInput
          style={styles.quantityInput}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="number-pad"
          accessibilityLabel="Shopping item quantity"
          selectTextOnFocus
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleAddItem}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Add shopping item"
        >
          <Text style={styles.plusIcon}>+</Text>

          <Text style={styles.buttonText}>
            Add item
          </Text>
        </TouchableOpacity>

      </View>

      {error ? (
        <Text style={styles.error}>
          {error}
        </Text>
      ) : null}

      {/* Cancel button */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={onCancel}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Cancel adding item"
      >
        <Text style={styles.cancelButtonText}>
          Cancel
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#DCE6D8',
    padding: 20,
    borderRadius: 28,
    marginBottom: 0,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2.2,
    color: '#718A7F',
    marginBottom: 6,
  },

  heading: {
    fontSize: 26,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#153D30',
    marginBottom: 20,
  },

  nameInput: {
    height: 53,
    backgroundColor: '#FBFAF6',
    borderRadius: 17,
    paddingHorizontal: 17,
    fontSize: 15,
    color: '#153D30',
    marginBottom: 11,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  quantityInput: {
    width: 96,
    height: 53,
    backgroundColor: '#FBFAF6',
    borderRadius: 17,
    textAlign: 'center',
    fontSize: 15,
    color: '#153D30',
  },

  button: {
    flex: 1,
    height: 53,
    backgroundColor: '#193D30',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 2,
  },

  plusIcon: {
    fontSize: 24,
    fontWeight: '300',
    color: '#FFFFFF',
    lineHeight: 27,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  error: {
    color: '#B54736',
    fontSize: 13,
    marginTop: 12,
    fontWeight: '500',
  },

  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    marginTop: 8,
  },

  cancelButtonText: {
    color: '#718A7F',
    fontSize: 14,
    fontWeight: '600',
  },
});
