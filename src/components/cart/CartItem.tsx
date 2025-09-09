'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiMinus, FiPlus, FiTrash2, FiHeart } from 'react-icons/fi'
import { CartItem as CartItemType } from '@/types'
import { formatPrice, cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
}

export default function CartItemComponent({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const [isUpdating, setIsUpdating] = useState(false)

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return
    
    setIsUpdating(true)
    try {
      onUpdateQuantity(item.id, newQuantity)
    } finally {
      setTimeout(() => setIsUpdating(false), 300)
    }
  }

  const handleRemove = () => {
    onRemove(item.id)
  }

  const itemPrice = item.product.salePrice || item.product.price
  const totalPrice = itemPrice * item.quantity

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <Link href={`/product/${item.product.id}`}>
          <div className="w-24 h-24 sm:w-20 sm:h-20 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200">
            <span className="text-xs text-gray-500">Image</span>
          </div>
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <Link href={`/product/${item.product.id}`}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 line-clamp-2">
                {item.product.name}
              </h3>
            </Link>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {item.product.category.name} • {item.product.brand}
            </p>

            {/* Selected Options */}
            {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {Object.entries(item.selectedOptions).map(([key, value]) => (
                  <span
                    key={key}
                    className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                  >
                    {key}: {value}
                  </span>
                ))}
              </div>
            )}

            {/* Stock Info */}
            {item.product.stock > 0 && item.product.stock <= 10 && (
              <p className="text-sm text-accent-600 font-medium mt-2">
                Only {item.product.stock} left in stock
              </p>
            )}
          </div>

          {/* Price */}
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              {item.product.salePrice ? (
                <>
                  <span className="text-lg font-bold text-accent-600">
                    {formatPrice(item.product.salePrice)}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(item.product.price)}
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {formatPrice(item.product.price)}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Total: {formatPrice(totalPrice)}
            </p>
          </div>
        </div>

        {/* Quantity and Actions */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            {/* Quantity Controls */}
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={isUpdating || item.quantity <= 1}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Decrease quantity"
              >
                <FiMinus className="w-4 h-4" />
              </button>
              
              <span className="px-4 py-2 border-x border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 font-medium min-w-[3rem] text-center">
                {isUpdating ? '...' : item.quantity}
              </span>
              
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={isUpdating || item.quantity >= item.product.stock}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Increase quantity"
              >
                <FiPlus className="w-4 h-4" />
              </button>
            </div>

            <span className="text-sm text-gray-600 dark:text-gray-400">
              × {formatPrice(itemPrice)} each
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors duration-200"
              aria-label="Move to wishlist"
            >
              <FiHeart className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleRemove}
              className="p-2 text-gray-500 hover:text-accent-600 dark:text-gray-400 dark:hover:text-accent-400 transition-colors duration-200"
              aria-label="Remove from cart"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}