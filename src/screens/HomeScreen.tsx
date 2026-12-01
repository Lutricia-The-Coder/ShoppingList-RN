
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

  useEffect(() => {
    dispatch(loadSavedItems());
  }, [dispatch]);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [feedback]);

  const showFeedback = (
    message: string,
    type: 'success' | 'error'
  ) => {
    setFeedback(message);
    setFeedbackType(type);
  };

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

  const handleDeleteItem = (id: string) => {
    const item = items.find(item => item.id === id);

    dispatch(deleteItem(id));

    showFeedback(
      `${item?.name ?? 'Item'} deleted successfully!`,
      'success'
    );
  };

  const handleTogglePurchased = (id: string) => {
    dispatch(togglePurchased(id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.bagHandle} />
            <View style={styles.bagBody}>
              <View style={styles.bagLine} />
            </View>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>
              MY WEEKLY
            </Text>

            <Text style={styles.title}>
              Market List
            </Text>
          </View>
        </View>

        {/* Feedback */}
        {feedback !== '' && (
          <FeedbackMessage
            message={feedback}
            type={feedbackType}
          />
        )}

        {error && (
          <FeedbackMessage
            message={error}
            type="error"
          />
        )}

        {/* Shopping list content */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#193D30"
            style={styles.loader}
          />
        ) : (
          <View style={styles.mainContent}>
            <AddItemForm
              onAddItem={handleAddItem}
            />

            <ShoppingList
              items={items}
              onTogglePurchased={handleTogglePurchased}
              onEditItem={handleEditItem}
              onDeleteItem={handleDeleteItem}
            />
          </View>
        )}

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EFE6',
  },

  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    gap: 12,
  },

  logoContainer: {
    width: 44,
    height: 44,
    backgroundColor: '#193D30',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bagHandle: {
    position: 'absolute',
    top: 10,
    width: 12,
    height: 9,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
    borderBottomWidth: 0,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },

  bagBody: {
    width: 17,
    height: 17,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
    borderRadius: 3,
    marginTop: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bagLine: {
    width: 7,
    height: 1.5,
    backgroundColor: '#FFFFFF',
  },

  headerText: {
    justifyContent: 'center',
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2.5,
    color: '#718A7F',
    marginBottom: 2,
  },

  title: {
    fontSize: 25,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#153D30',
  },

  mainContent: {
    flex: 1,
    gap: 20,
  },

  loader: {
    marginTop: 50,
  },
});
