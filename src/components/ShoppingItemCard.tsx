
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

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
        <View style={styles.editContainer}>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Item name"
            placeholderTextColor="#999990"
            accessibilityLabel="Edit item name"
          />

          <TextInput
            style={styles.input}
            value={quantity}
            onChangeText={setQuantity}
            placeholder="Quantity"
            placeholderTextColor="#999990"
            keyboardType="number-pad"
            accessibilityLabel="Edit item quantity"
          />

          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}

          <View style={styles.editActions}>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              accessibilityRole="button"
              accessibilityLabel="Save changes"
            >
              <Ionicons
                name="checkmark"
                size={18}
                color="#FFFFFF"
              />
              <Text style={styles.actionText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancel}
              accessibilityRole="button"
              accessibilityLabel="Cancel editing"
            >
              <Ionicons
                name="close"
                size={18}
                color="#FFFFFF"
              />
              <Text style={styles.actionText}>Cancel</Text>
            </TouchableOpacity>
          </View>

        </View>
      ) : (
        <View style={styles.row}>

          {/* Purchased checkbox */}
          <TouchableOpacity
            style={[
              styles.checkbox,
              item.purchased && styles.checkedCheckbox,
            ]}
            onPress={() => onTogglePurchased(item.id)}
            accessibilityRole="checkbox"
            accessibilityState={{
              checked: item.purchased,
            }}
            accessibilityLabel={`Mark ${item.name} as purchased`}
          >
            {item.purchased && (
              <Ionicons
                name="checkmark"
                size={17}
                color="#FFFFFF"
              />
            )}
          </TouchableOpacity>

          {/* Item details */}
          <View style={styles.itemDetails}>
            <Text
              style={[
                styles.itemName,
                item.purchased && styles.purchasedText,
              ]}
              numberOfLines={1}
            >
              {item.name}
            </Text>

            <Text style={styles.quantity}>
              Quantity: {item.quantity}
            </Text>
          </View>

          {/* Edit and delete icons */}
          <View style={styles.actions}>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setIsEditing(true)}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${item.name}`}
            >
              <Ionicons
                name="pencil-outline"
                size={19}
                color="#718A7F"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => onDeleteItem(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Delete ${item.name}`}
            >
              <Ionicons
                name="trash-outline"
                size={19}
                color="#987D72"
              />
            </TouchableOpacity>

          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FBFAF6',
    paddingHorizontal: 16,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7DE',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 29,
    height: 29,
    borderWidth: 2,
    borderColor: '#BCC8BF',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: '#FBFAF6',
  },

  checkedCheckbox: {
    backgroundColor: '#587A6B',
    borderColor: '#587A6B',
  },

  itemDetails: {
    flex: 1,
    minWidth: 0,
  },

  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#153D30',
  },

  purchasedText: {
    textDecorationLine: 'line-through',
    color: '#92958E',
  },

  quantity: {
    color: '#829087',
    fontSize: 12,
    marginTop: 4,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginLeft: 8,
  },

  iconButton: {
    width: 29,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  editContainer: {
    gap: 10,
  },

  input: {
    backgroundColor: '#F3EFE6',
    borderWidth: 1,
    borderColor: '#D9DFD5',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: 14,
    color: '#153D30',
  },

  error: {
    color: '#B54736',
    fontSize: 13,
  },

  editActions: {
    flexDirection: 'row',
    gap: 10,
  },

  saveButton: {
    flex: 1,
    backgroundColor: '#193D30',
    padding: 11,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#8B9189',
    padding: 11,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
