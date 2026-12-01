
import shoppingListReducer, {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} from '../ShoppingListSlice';

import { ShoppingItem } from '../../../types/ShoppingItem';

describe('Shopping List Redux Tests', () => {
  let initialState: { items: ShoppingItem[]; loading: boolean; error: string | null };

  beforeEach(() => {
    initialState = {
      items: [],
      loading: false,
      error: null,
    };
  });

  test('should add a shopping item', () => {
    const newState = shoppingListReducer(
      initialState,
      addItem('Bread', 2)
    );

    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].name).toBe('Bread');
    expect(newState.items[0].quantity).toBe(2);
    expect(newState.items[0].purchased).toBe(false);
    expect(newState.items[0].id).toBeDefined();
  });

  test('should edit a shopping item', () => {
    const item: ShoppingItem = {
      id: '1',
      name: 'Bread',
      quantity: 2,
      purchased: false,
    };

    const state = {
      ...initialState,
      items: [item],
    };

    const newState = shoppingListReducer(
      state,
      editItem({
        id: '1',
        name: 'Whole Wheat Bread',
        quantity: 3,
      })
    );

    expect(newState.items[0].name).toBe('Whole Wheat Bread');
    expect(newState.items[0].quantity).toBe(3);
  });

  test('should delete a shopping item', () => {
    const item: ShoppingItem = {
      id: '1',
      name: 'Milk',
      quantity: 1,
      purchased: false,
    };

    const state = {
      ...initialState,
      items: [item],
    };

    const newState = shoppingListReducer(
      state,
      deleteItem('1')
    );

    expect(newState.items).toHaveLength(0);
  });

  test('should toggle purchased status', () => {
    const item: ShoppingItem = {
      id: '1',
      name: 'Eggs',
      quantity: 12,
      purchased: false,
    };

    const state = {
      ...initialState,
      items: [item],
    };

    const newState = shoppingListReducer(
      state,
      togglePurchased('1')
    );

    expect(newState.items[0].purchased).toBe(true);
  });
});
