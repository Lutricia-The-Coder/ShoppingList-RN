
import React, { useEffect, useState } from 'react';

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
import FeedbackMessage from '../components/FeedbackMessage';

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

  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] =
    useState<'success' | 'error'>('success');

  // Load saved items when the screen opens
  useEffect(() => {
    dispatch(loadSavedItems());
  }, [dispatch]);

  // Automatically hide feedback after 3 seconds
  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [feedback]);

  // Display feedback message
  const showFeedback = (
    message: string,
    type: 'success' | 'error'
  ) => {
    setFeedback(message);
    setFeedbackType(type);
  };

  // Add shopping item
  const handleAddItem = (
    name: string,
    quantity: number
  ) => {
    dispatch(addItem(name, quantity));

    showFeedback(
      `${name} added successfully!`,
      'success'
    );
  };

  // Edit shopping item
  const handleEditItem = (
    id: string,
    name: string,
    quantity: number
  ) => {
    dispatch(editItem({ id, name, quantity }));

    showFeedback(
      `${name} updated successfully!`,
      'success'
    );
  };

  // Delete shopping item
  const handleDeleteItem = (id: string) => {
    const item = items.find(
      item => item.id === id
    );

    dispatch(deleteItem(id));

    showFeedback(
      `${item?.name ?? 'Item'} deleted successfully!`,
      'success'
    );
  };

  // Mark item as purchased or not purchased
  const handleTogglePurchased = (id: string) => {
    dispatch(togglePurchased(id));
  };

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

      <FeedbackMessage
        message={feedback}
        type={feedbackType}
      />

      {error && (
        <FeedbackMessage
          message={error}
          type="error"
        />
      )}

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <AddItemForm
            onAddItem={handleAddItem}
          />

          <ShoppingList
            items={items}
            onTogglePurchased={handleTogglePurchased}
            onEditItem={handleEditItem}
            onDeleteItem={handleDeleteItem}
          />
        </>
      )}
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
