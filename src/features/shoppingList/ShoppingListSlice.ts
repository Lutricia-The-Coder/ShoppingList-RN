
import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
  nanoid,
} from '@reduxjs/toolkit';

import { ShoppingItem } from '../../types/ShoppingItem';
import { loadShoppingItems } from '../../storage/shoppingListStorage';

// Load saved items from AsyncStorage
export const loadSavedItems = createAsyncThunk(
  'shoppingList/loadSavedItems',
  async () => {
    return await loadShoppingItems();
  }
);

interface ShoppingListState {
  items: ShoppingItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ShoppingListState = {
  items: [],
  loading: true,
  error: null,
};

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,

  reducers: {
    addItem: {
      reducer: (state, action: PayloadAction<ShoppingItem>) => {
        state.items.push(action.payload);
      },

      prepare: (name: string, quantity: number) => ({
        payload: {
          id: nanoid(),
          name,
          quantity,
          purchased: false,
        },
      }),
    },

    editItem: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        quantity: number;
      }>
    ) => {
      const item = state.items.find(
        item => item.id === action.payload.id
      );

      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    },

    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },
  },

  extraReducers: builder => {
    builder
      .addCase(loadSavedItems.pending, state => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loadSavedItems.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })

      .addCase(loadSavedItems.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || 'Could not load your shopping list.';
      });
  },
});

export const {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;
