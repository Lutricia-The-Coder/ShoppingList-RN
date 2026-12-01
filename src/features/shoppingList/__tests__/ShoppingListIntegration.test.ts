
import { configureStore } from '@reduxjs/toolkit';
import { setStorageError } from '../ShoppingListSlice';
import shoppingListReducer, {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} from '../ShoppingListSlice';

describe('Shopping List Redux Integration Tests', () => {
  const createTestStore = () => {
    return configureStore({
      reducer: {
        shoppingList: shoppingListReducer,
      },
    });
  };

  test('should update the store when an item is added', () => {
    const store = createTestStore();

    store.dispatch(addItem('Bread', 2));

    const state = store.getState().shoppingList;

    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe('Bread');
    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].purchased).toBe(false);
  });

  test('should update the store when an item is edited', () => {
    const store = createTestStore();

    store.dispatch(addItem('Milk', 1));

    const itemId = store.getState().shoppingList.items[0].id;

    store.dispatch(
      editItem({
        id: itemId,
        name: 'Full Cream Milk',
        quantity: 3,
      })
    );

    const state = store.getState().shoppingList;

    expect(state.items[0].name).toBe('Full Cream Milk');
    expect(state.items[0].quantity).toBe(3);
  });

  test('should update the store when an item is marked as purchased', () => {
    const store = createTestStore();

    store.dispatch(addItem('Eggs', 12));

    const itemId = store.getState().shoppingList.items[0].id;

    store.dispatch(togglePurchased(itemId));

    expect(
      store.getState().shoppingList.items[0].purchased
    ).toBe(true);
  });

  test('should update the store when an item is deleted', () => {
    const store = createTestStore();

    store.dispatch(addItem('Apples', 5));

    const itemId = store.getState().shoppingList.items[0].id;

    store.dispatch(deleteItem(itemId));

    expect(store.getState().shoppingList.items).toHaveLength(0);
  });

test('should store a storage error message in Redux state', () => {
  const store = createTestStore();

  store.dispatch(
    setStorageError('Your changes could not be saved. Please try again.')
  );

  expect(store.getState().shoppingList.error).toBe(
    'Your changes could not be saved. Please try again.'
  );
});

test('should clear the storage error from Redux state', () => {
  const store = createTestStore();

  store.dispatch(setStorageError('Storage unavailable'));
  store.dispatch(setStorageError(null));

  expect(store.getState().shoppingList.error).toBeNull();
});

});
