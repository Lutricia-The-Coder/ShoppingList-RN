
import React from 'react';

import {
  FlatList,
  View,
  StyleSheet,
} from 'react-native';

import { ShoppingItem } from '../types/ShoppingItem';

import ShoppingItemCard from './ShoppingItemCard';
import EmptyList from './EmptyList';

interface ShoppingListProps {
  items: ShoppingItem[];

  onTogglePurchased: (id: string) => void;

  onEditItem: (
    id: string,
    name: string,
    quantity: number
  ) => void;

  onDeleteItem: (id: string) => void;
}

export default function ShoppingList({
  items,
  onTogglePurchased,
  onEditItem,
  onDeleteItem,
}: ShoppingListProps) {
  if (items.length === 0) {
    return <EmptyList />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShoppingItemCard
            item={item}
            onTogglePurchased={onTogglePurchased}
            onEditItem={onEditItem}
            onDeleteItem={onDeleteItem}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
