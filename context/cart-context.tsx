"use client";

import { createContext, useMemo, useReducer } from "react";
import { CartItem, MenuItem } from "@/types";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; payload: MenuItem }
  | { type: "INCREASE"; payload: string }
  | { type: "DECREASE"; payload: string }
  | { type: "REMOVE"; payload: string }
  | { type: "CLEAR" };

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (item: MenuItem) => void;
  increaseQty: (itemId: string) => void;
  decreaseQty: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

const initialState: CartState = {
  items: [],
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.items.find((cartItem) => cartItem.item.id === action.payload.id);
      if (exists) {
        return {
          items: state.items.map((cartItem) =>
            cartItem.item.id === action.payload.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          ),
        };
      }
      return {
        items: [...state.items, { item: action.payload, quantity: 1 }],
      };
    }
    case "INCREASE": {
      return {
        items: state.items.map((cartItem) =>
          cartItem.item.id === action.payload
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        ),
      };
    }
    case "DECREASE": {
      return {
        items: state.items
          .map((cartItem) =>
            cartItem.item.id === action.payload
              ? { ...cartItem, quantity: cartItem.quantity - 1 }
              : cartItem,
          )
          .filter((cartItem) => cartItem.quantity > 0),
      };
    }
    case "REMOVE": {
      return {
        items: state.items.filter((cartItem) => cartItem.item.id !== action.payload),
      };
    }
    case "CLEAR": {
      return initialState;
    }
    default:
      return state;
  }
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.items.reduce((count, cartItem) => count + cartItem.quantity, 0);
    const subtotal = state.items.reduce(
      (total, cartItem) => total + cartItem.item.price * cartItem.quantity,
      0,
    );

    return {
      items: state.items,
      itemCount,
      subtotal,
      addItem: (item) => dispatch({ type: "ADD_ITEM", payload: item }),
      increaseQty: (itemId) => dispatch({ type: "INCREASE", payload: itemId }),
      decreaseQty: (itemId) => dispatch({ type: "DECREASE", payload: itemId }),
      removeItem: (itemId) => dispatch({ type: "REMOVE", payload: itemId }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
