'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  FiHeart, 
  FiShoppingCart, 
  FiStar,
  FiEye
} from 'react-icons/fi'
import { Product } from '@/types'
import { cn, formatPrice, calculateDiscount } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { useCart } from '@/hooks/useCart'

interface ProductCardProps {
  product: Product
  className?: string
  showQuickView?: boolean
}

export default function ProductCard({ 
  product, 
  className,
  showQuickView = true 
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { addItem, isInCart, getItemQuantity } = useCart()

  const discount = product.salePrice 
    ? calculateDiscount(product.price, product.salePrice)
    : 0

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsLoading(true)
    try {
      addItem(product, 1)
      // You could add toast notification here
    } catch (error) {
      console.error('Failed to add item to cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
    // In real app, this would update the database
  }

  const itemQuantity = getItemQuantity(product.id)

  return (
    <div className={cn(
      'group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden',
      className
    )}>
      <Link href={`/product/${product.id}`}>
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
          {/* Placeholder image */}
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-500 text-sm">Product Image</span>
          </div>
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isFeatured && (
              <span className="px-2 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                Featured
              </span>
            )}
            {discount > 0 && (
              <span className="px-2 py-1 bg-accent-500 text-white text-xs font-medium rounded-full">
                -{discount}%
              </span>
            )}
            {!product.stock && (
              <span className="px-2 py-1 bg-gray-500 text-white text-xs font-medium rounded-full">
                Out of Stock
              </span>
            )}
          </div>

          {/* Hover Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleWishlist}
              className={cn(
                'p-2 rounded-full shadow-lg transition-colors duration-200',
                isWishlisted
                  ? 'bg-accent-500 text-white'
                  : 'bg-white dark:bg-gray-800 hover:bg-accent-500 hover:text-white'
              )}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart className={cn('w-4 h-4', isWishlisted && 'fill-current')} />
            </button>
            
            {showQuickView && (
              <button
                className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-primary-500 hover:text-white transition-colors duration-200"
                aria-label="Quick view"
              >
                <FiEye className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Add to Cart - appears on hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            {product.stock > 0 ? (
              <Button
                onClick={handleAddToCart}
                loading={isLoading}
                variant="primary"
                size="sm"
                className="w-full"
              >
                <FiShoppingCart className="w-4 h-4 mr-2" />
                {itemQuantity > 0 ? `In Cart (${itemQuantity})` : 'Add to Cart'}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                disabled
              >
                Out of Stock
              </Button>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <div className="text-sm text-primary-600 font-medium mb-1">
            {product.category.name}
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={cn(
                    'w-4 h-4',
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300 dark:text-gray-600'
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-2">
            {product.salePrice ? (
              <>
                <span className="text-lg font-bold text-accent-600">
                  {formatPrice(product.salePrice)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Stock Info */}
          {product.stock > 0 && product.stock <= 10 && (
            <p className="text-sm text-accent-600 font-medium">
              Only {product.stock} left in stock!
            </p>
          )}
        </div>
      </Link>
    </div>
  )
}