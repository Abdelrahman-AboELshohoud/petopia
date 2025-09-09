'use client'

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { Cart, CartItem, Product } from '@/types'

interface CartContextType {
  cart: Cart
  addItem: (product: Product, quantity?: number, selectedOptions?: Record<string, string>) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getItemQuantity: (productId: string) => number
  isInCart: (productId: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number; selectedOptions?: Record<string, string> } }
  | { type: 'REMOVE_ITEM'; payload: { itemId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart }

const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, selectedOptions } = action.payload
      const existingItemIndex = state.items.findIndex(
        item => 
          item.product.id === product.id && 
          JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      )

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items]
        updatedItems[existingItemIndex].quantity += quantity
        return {
          ...state,
          items: updatedItems,
          itemCount: state.itemCount + quantity,
          total: calculateTotal(updatedItems),
        }
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${Date.now()}-${Math.random()}`,
          product,
          quantity,
          selectedOptions,
        }
        const updatedItems = [...state.items, newItem]
        return {
          ...state,
          items: updatedItems,
          itemCount: state.itemCount + quantity,
          total: calculateTotal(updatedItems),
        }
      }
    }

    case 'REMOVE_ITEM': {
      const { itemId } = action.payload
      const itemToRemove = state.items.find(item => item.id === itemId)
      if (!itemToRemove) return state

      const updatedItems = state.items.filter(item => item.id !== itemId)
      return {
        ...state,
        items: updatedItems,
        itemCount: state.itemCount - itemToRemove.quantity,
        total: calculateTotal(updatedItems),
      }
    }

    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload
      if (quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: { itemId } })
      }

      const itemIndex = state.items.findIndex(item => item.id === itemId)
      if (itemIndex === -1) return state

      const updatedItems = [...state.items]
      const oldQuantity = updatedItems[itemIndex].quantity
      updatedItems[itemIndex].quantity = quantity

      return {
        ...state,
        items: updatedItems,
        itemCount: state.itemCount - oldQuantity + quantity,
        total: calculateTotal(updatedItems),
      }
    }

    case 'CLEAR_CART': {
      return {
        items: [],
        total: 0,
        itemCount: 0,
      }
    }

    case 'LOAD_CART': {
      return action.payload
    }

    default:
      return state
  }
}

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => {
    const price = item.product.salePrice || item.product.price
    return total + (price * item.quantity)
  }, 0)
}

const initialCart: Cart = {
  items: [],
  total: 0,
  itemCount: 0,
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('petopia-cart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        dispatch({ type: 'LOAD_CART', payload: parsedCart })
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('petopia-cart', JSON.stringify(cart))
  }, [cart])

  const addItem = (
    product: Product, 
    quantity: number = 1, 
    selectedOptions?: Record<string, string>
  ) => {
    dispatch({ 
      type: 'ADD_ITEM', 
      payload: { product, quantity, selectedOptions } 
    })
  }

  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { itemId } })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const getItemQuantity = (productId: string): number => {
    return cart.items
      .filter(item => item.product.id === productId)
      .reduce((total, item) => total + item.quantity, 0)
  }

  const isInCart = (productId: string): boolean => {
    return cart.items.some(item => item.product.id === productId)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemQuantity,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}