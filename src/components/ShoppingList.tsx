
import React from 'react';

import {
  FlatList,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { ShoppingItem } from '../types/ShoppingItem';

import ShoppingItemCard from './ShoppingItemCard';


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

  const purchasedCount = items.filter(
    item => item.purchased
  ).length;

  const progress = items.length > 0
    ? Math.round((purchasedCount / items.length) * 100)
    : 0;

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.eyebrow}>
          YOUR BASKET
        </Text>

        <View style={styles.headingRow}>
          <Text style={styles.heading}>
            Shopping list
          </Text>

          <Text style={styles.percentage}>
            {progress}%
          </Text>
        </View>

        <View
          style={styles.progressBackground}
          accessibilityRole="progressbar"
          accessibilityValue={{
            min: 0,
            max: 100,
            now: progress,
          }}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` },
            ]}
          />
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ShoppingItemCard
            item={item}
            onTogglePurchased={onTogglePurchased}
            onEditItem={onEditItem}
            onDeleteItem={onDeleteItem}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          items.length === 0
            ? styles.emptyContainer
            : undefined
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBFAF6',
    borderRadius: 29,
    borderWidth: 1,
    borderColor: '#E1DED5',
    overflow: 'hidden',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 21,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE7DE',
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2.2,
    color: '#718A7F',
    marginBottom: 5,
  },

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  heading: {
    fontSize: 25,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#153D30',
  },

  percentage: {
    fontSize: 13,
    color: '#315C4B',
    fontWeight: '500',
  },

  progressBackground: {
    height: 6,
    backgroundColor: '#E6E5DF',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#E4774D',
    borderRadius: 10,
  },

  emptyContainer: {
    flexGrow: 1,
  },
});
