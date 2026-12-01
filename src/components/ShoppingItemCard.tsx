
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { ShoppingItem } from '../types/ShoppingItem';

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onTogglePurchased: (id: string) => void;
  onEditItem: (
    id: string,
    name: string,
    quantity: number
  ) => void;
  onDeleteItem: (id: string) => void;
}

export default function ShoppingItemCard({
  item,
  onTogglePurchased,
  onEditItem,
  onDeleteItem,
}: ShoppingItemCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(
    String(item.quantity)
  );
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmedName = name.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      setError('Item name cannot be empty.');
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

    onEditItem(item.id, trimmedName, parsedQuantity);

    setIsEditing(false);
    setError('');
  };

  const handleCancel = () => {
    setName(item.name);
    setQuantity(String(item.quantity));
    setError('');
    setIsEditing(false);
  };

  return (
    <View style={styles.card}>
      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Item name"
            accessibilityLabel="Edit item name"
          />

          <TextInput
            style={styles.input}
            value={quantity}
            onChangeText={setQuantity}
            placeholder="Quantity"
            keyboardType="number-pad"
            accessibilityLabel="Edit item quantity"
          />

          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancel}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => onTogglePurchased(item.id)}
            accessibilityRole="checkbox"
            accessibilityState={{
              checked: item.purchased,
            }}
            accessibilityLabel={`Mark ${item.name} as purchased`}
          >
            <Text style={styles.checkboxText}>
              {item.purchased ? '✓' : ''}
            </Text>
          </TouchableOpacity>

          <View style={styles.itemDetails}>
            <Text
              style={[
                styles.itemName,
                item.purchased && styles.purchasedText,
              ]}
            >
              {item.name}
            </Text>

            <Text style={styles.quantity}>
              Quantity: {item.quantity}
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setIsEditing(true)}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${item.name}`}
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => onDeleteItem(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Delete ${item.name}`}
            >
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 2,
    borderColor: '#2878D0',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  checkboxText: {
    color: '#2878D0',
    fontWeight: 'bold',
    fontSize: 17,
  },

  itemDetails: {
    flex: 1,
  },

  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  purchasedText: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },

  quantity: {
    color: '#777777',
    marginTop: 4,
  },

  actions: {
    flexDirection: 'row',
    gap: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  error: {
    color: 'red',
    marginBottom: 10,
  },

  editButton: {
    backgroundColor: '#2878D0',
    padding: 8,
    borderRadius: 6,
  },

  deleteButton: {
    backgroundColor: '#D94343',
    padding: 8,
    borderRadius: 6,
  },

  saveButton: {
    backgroundColor: '#269B59',
    padding: 10,
    borderRadius: 6,
  },

  cancelButton: {
    backgroundColor: '#777777',
    padding: 10,
    borderRadius: 6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
