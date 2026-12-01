
import React, { useEffect, useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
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
import EmptyList from '../components/EmptyList';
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

  // Controls whether the add-item form is visible
  const [showForm, setShowForm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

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

  // Function to handle adding a new item
const handleAddItem = (
  name: string,
  quantity: number
) => {
  // Check for an existing item (case-insensitive)
  const duplicateItem = items.some(
    item =>
      item.name.trim().toLowerCase() ===
      name.trim().toLowerCase()
  );

  if (duplicateItem) {
    showFeedback(
      `${name} is already in your shopping list!`,
      'error'
    );

    return;
  }

  dispatch(addItem(name, quantity));

  setShowForm(false);

  showFeedback(
    `${name} added successfully!`,
    'success'
  );
};

//editItem function to dispatch the editItem action and show feedback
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
//deleteItem function to dispatch the deleteItem action and show feedback
  const handleDeleteItem = (id: string) => {
    const item = items.find(item => item.id === id);
    setItemToDelete({
      id,
      name: item?.name ?? 'This item',
    });
  };

  const confirmDeleteItem = () => {
    if (!itemToDelete) {
      return;
    }

    dispatch(deleteItem(itemToDelete.id));
    showFeedback(
      `${itemToDelete.name} deleted successfully!`,
      'success'
    );
    setItemToDelete(null);
  };
// Function to handle toggling the purchased status of an item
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

        {/* Main content */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#193D30"
            style={styles.loader}
          />
        ) : (
          <View style={styles.mainContent}>

            {/* Empty state */}
            {items.length === 0 && !showForm && (
              <EmptyList
                onAddItem={() => setShowForm(true)}
              />
            )}

            {/* Add item form */}
            {showForm && (
  <AddItemForm
    onAddItem={handleAddItem}
    onCancel={() => setShowForm(false)}
  />
)}

            {/* Shopping list */}
            {items.length > 0 && !showForm && (
              <>
                <TouchableOpacity
                  style={styles.addAnotherButton}
                  onPress={() => setShowForm(true)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                >
                  <Text style={styles.addAnotherText}>
                    + Add Item
                  </Text>
                </TouchableOpacity>

                <ShoppingList
                  items={items}
                  onTogglePurchased={handleTogglePurchased}
                  onEditItem={handleEditItem}
                  onDeleteItem={handleDeleteItem}
                />
              </>
            )}

          </View>
        )}

      </View>

      <Modal
        transparent
        visible={itemToDelete !== null}
        animationType="fade"
        onRequestClose={() => setItemToDelete(null)}
      >
        <View style={styles.deleteOverlay}>
          <View
            style={styles.deleteDialog}
            accessibilityViewIsModal
          >
            <View style={styles.deleteIcon}>
              <Text style={styles.deleteIconText}>!</Text>
            </View>

            <Text style={styles.deleteTitle}>Delete this item?</Text>
            <Text style={styles.deleteMessage}>
              Are you sure you want to delete &quot;{itemToDelete?.name}&quot;?
              {'\n'}This action cannot be undone.
            </Text>

            <View style={styles.deleteActions}>
              <TouchableOpacity
                style={styles.cancelDeleteButton}
                onPress={() => setItemToDelete(null)}
                activeOpacity={0.8}
                accessibilityRole="button"
              >
                <Text style={styles.cancelDeleteText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDeleteButton}
                onPress={confirmDeleteItem}
                activeOpacity={0.8}
                accessibilityRole="button"
              >
                <Text style={styles.confirmDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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

  addAnotherButton: {
    backgroundColor: '#193D30',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  addAnotherText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  loader: {
    marginTop: 50,
  },

  deleteOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(20, 32, 27, 0.55)',
  },

  deleteDialog: {
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 22,
    backgroundColor: '#FFFEFA',
    borderRadius: 22,
    elevation: 8,
    shadowColor: '#14201B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },

  deleteIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderRadius: 24,
    backgroundColor: '#FCE9E6',
  },

  deleteIconText: {
    color: '#B9382D',
    fontSize: 25,
    fontWeight: '700',
  },

  deleteTitle: {
    color: '#153D30',
    fontSize: 21,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  deleteMessage: {
    marginTop: 10,
    color: '#66766F',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },

  deleteActions: {
    width: '100%',
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },

  cancelDeleteButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#D9E1DC',
    borderRadius: 13,
  },

  cancelDeleteText: {
    color: '#193D30',
    fontSize: 15,
    fontWeight: '600',
  },

  confirmDeleteButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: 13,
    backgroundColor: '#B9382D',
  },

  confirmDeleteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
