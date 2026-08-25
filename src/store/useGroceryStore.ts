"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type GroceryItem = {
  id: string;
  name: string;
  price: number;
  category: string;
};

export type CartItem = GroceryItem & {
  quantity: number;
};

type HistoryAction = {
  cart: CartItem[];
};

type GroceryStore = {
  items: GroceryItem[];
  cart: CartItem[];
  history: HistoryAction[];

  search: string;
  category: string;
  sortBy: string;

  couponCode: string;
  couponDiscount: number;

  addItem: (item: GroceryItem) => void;
  removeItem: (id: string) => void;

  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  setSortBy: (sortBy: string) => void;

  applyCoupon: (code: string) => boolean;
  undoLastAction: () => void;

  getSubtotal: () => number;
  getThresholdDiscount: () => number;
  getTotalDiscount: () => number;
  getTotal: () => number;
};

const groceryItems: GroceryItem[] = [
  {
    id: "1",
    name: "Milk",
    price: 60,
    category: "Dairy",
  },
  {
    id: "2",
    name: "Bread",
    price: 45,
    category: "Bakery",
  },
  {
    id: "3",
    name: "Apple",
    price: 120,
    category: "Fruits",
  },
  {
    id: "4",
    name: "Rice",
    price: 80,
    category: "Grains",
  },
  {
    id: "5",
    name: "Eggs",
    price: 90,
    category: "Dairy",
  },
  {
    id: "6",
    name: "Potato",
    price: 40,
    category: "Vegetables",
  },
  {
    id: "7",
    name: "Chicken",
    price: 220,
    category: "Meat",
  },
];

const coupons: Record<string, number> = {
  SAVE10: 10,
  SAVE20: 20,
  GROCERY15: 15,
};

export const useGroceryStore = create<GroceryStore>()(
  persist(
    (set, get) => ({
      items: groceryItems,
      cart: [],
      history: [],

      search: "",
      category: "all",
      sortBy: "default",

      couponCode: "",
      couponDiscount: 0,

      addItem: (item) => {
        set((state) => {
          const previousCart = [...state.cart];

          const existingItem = state.cart.find(
            (cartItem) => cartItem.id === item.id
          );

          if (existingItem) {
            return {
              cart: state.cart.map((cartItem) =>
                cartItem.id === item.id
                  ? {
                      ...cartItem,
                      quantity: cartItem.quantity + 1,
                    }
                  : cartItem
              ),
              history: [
                ...state.history,
                {
                  cart: previousCart,
                },
              ],
            };
          }

          return {
            cart: [
              ...state.cart,
              {
                ...item,
                quantity: 1,
              },
            ],
            history: [
              ...state.history,
              {
                cart: previousCart,
              },
            ],
          };
        });
      },

      removeItem: (id) => {
        set((state) => {
          const previousCart = [...state.cart];

          const existingItem = state.cart.find(
            (item) => item.id === id
          );

          if (!existingItem) {
            return state;
          }

          if (existingItem.quantity > 1) {
            return {
              cart: state.cart.map((item) =>
                item.id === id
                  ? {
                      ...item,
                      quantity: item.quantity - 1,
                    }
                  : item
              ),
              history: [
                ...state.history,
                {
                  cart: previousCart,
                },
              ],
            };
          }

          return {
            cart: state.cart.filter((item) => item.id !== id),
            history: [
              ...state.history,
              {
                cart: previousCart,
              },
            ],
          };
        });
      },

      setSearch: (search) => {
        set({ search });
      },

      setCategory: (category) => {
        set({ category });
      },

      setSortBy: (sortBy) => {
        set({ sortBy });
      },

      applyCoupon: (code) => {
        const formattedCode = code.trim().toUpperCase();

        if (!coupons[formattedCode]) {
          set({
            couponCode: "",
            couponDiscount: 0,
          });

          return false;
        }

        set({
          couponCode: formattedCode,
          couponDiscount: coupons[formattedCode],
        });

        return true;
      },

      undoLastAction: () => {
        set((state) => {
          if (state.history.length === 0) {
            return state;
          }

          const previousState =
            state.history[state.history.length - 1];

          return {
            cart: previousState.cart,
            history: state.history.slice(0, -1),
          };
        });
      },

      getSubtotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getThresholdDiscount: () => {
        const subtotal = get().getSubtotal();

        if (subtotal >= 1000) {
          return 15;
        }

        if (subtotal >= 500) {
          return 10;
        }

        return 0;
      },

      getTotalDiscount: () => {
        const thresholdDiscount =
          get().getThresholdDiscount();

        const couponDiscount =
          get().couponDiscount;

        return Math.max(
          thresholdDiscount,
          couponDiscount
        );
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();

        const discount =
          get().getTotalDiscount();

        return subtotal - subtotal * (discount / 100);
      },
    }),
    {
      name: "grocery-store",
    }
  )
);