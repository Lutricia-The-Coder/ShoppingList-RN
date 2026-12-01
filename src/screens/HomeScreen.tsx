import React, { useEffect } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';

import {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  loadSavedItems,
} from '../features/shoppingList/ShoppingListSlice';

import AddItemForm from '../components/AddItemForm';
import ShoppingList from '../components/ShoppingList';
export default function HomeScreen() {
  const dispatch = useAppDispatch();
const items = useAppSelector(
  state => state.shoppingList.items
);
const loading = useAppSelector(
  state => state.shoppingList.loading
);

const error = useAppSelector(
  state => state.shoppingList.error
);

useEffect(() => {
  dispatch(loadSavedItems());
}, [dispatch]);

  const handleAddItem = (name: string, quantity: number) => {
    dispatch(addItem(name, quantity));
  };

  const handleEditItem = (
    id: string,
    name: string,
    quantity: number
  ) => {
    dispatch(editItem({ id, name, quantity }));
  };

  const handleDeleteItem = (id: string) => {
    dispatch(deleteItem(id));
  };

  const handleTogglePurchased = (id: string) => {
    dispatch(togglePurchased(id));
  };

  // Load saved items from AsyncStorage when the component mounts
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          My Shopping List
        </Text>

        <Text style={styles.subtitle}>
          Keep track of your shopping items
        </Text>
      </View>
{loading ? (
  <ActivityIndicator size="large" />
) : (
  <>
    {error && <Text>{error}</Text>}

    <AddItemForm onAddItem={handleAddItem} />

    <ShoppingList
      items={items}
      onTogglePurchased={handleTogglePurchased}
      onEditItem={handleEditItem}
      onDeleteItem={handleDeleteItem}
    />
  </>
)}
      <AddItemForm onAddItem={handleAddItem} />

      <ShoppingList
        items={items}
        onTogglePurchased={handleTogglePurchased}
        onEditItem={handleEditItem}
        onDeleteItem={handleDeleteItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 16,
  },

  header: {
    marginTop: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },
});
