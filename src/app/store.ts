
import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';

import shoppingListReducer from '../features/shoppingList/ShoppingListSlice';

import {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} from '../features/shoppingList/ShoppingListSlice';

import { saveShoppingItems } from '../storage/shoppingListStorage';

const shoppingListListener = createListenerMiddleware();

shoppingListListener.startListening({
  matcher: isAnyOf(
    addItem,
    editItem,
    deleteItem,
    togglePurchased
  ),

  effect: async (_action, listenerApi) => {
    const state = listenerApi.getState() as RootState;

    try {
      await saveShoppingItems(state.shoppingList.items);
    } catch (error) {
      console.error('Could not save shopping list:', error);
    }
  },
});

export const store = configureStore({
  reducer: {
    shoppingList: shoppingListReducer,
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().prepend(shoppingListListener.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
