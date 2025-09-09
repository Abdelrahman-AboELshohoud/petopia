'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { 
  FiShoppingBag, 
  FiArrowLeft, 
  FiShield,
  FiTruck,
  FiCreditCard,
  FiTag
} from 'react-icons/fi'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'
import CartItemComponent from '@/components/cart/CartItem'

export default function CartPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { cart, updateQuantity, removeItem, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  // Calculate totals
  const subtotal = cart.total
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08 // 8% tax
  const promoDiscount = promoApplied ? subtotal * 0.1 : 0 // 10% discount
  const total = subtotal + shipping + tax - promoDiscount

  const handlePromoCode = () => {
    if (promoCode.toLowerCase() === 'petlover10') {
      setPromoApplied(true)
    }
  }

  const handleCheckout = async () => {
    if (!session) {
      router.push('/auth/signin?callbackUrl=/cart')
      return
    }

    setIsCheckingOut(true)
    try {
      // Simulate checkout process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real app, you would:
      // 1. Create order in database
      // 2. Process payment
      // 3. Clear cart
      // 4. Redirect to success page
      
      router.push('/checkout/success')
    } catch (error) {
      console.error('Checkout failed:', error)
    } finally {
      setIsCheckingOut(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <FiShoppingBag className="mx-auto w-24 h-24 text-gray-400 mb-8" />
            <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Your cart is empty
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Button
              size="lg"
              leftIcon={<FiArrowLeft />}
              onClick={() => router.push('/shop')}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<FiArrowLeft />}
              onClick={() => router.back()}
            >
              Back
            </Button>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold">
              Shopping Cart
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4 mb-6">
              {cart.items.map((item) => (
                <CartItemComponent
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div>
                <h3 className="font-semibold mb-1">Need something else?</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Continue shopping to explore more products
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => router.push('/shop')}
              >
                Continue Shopping
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-8">
              <h2 className="text-xl font-heading font-bold mb-6">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    disabled={promoApplied}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm disabled:opacity-50"
                  />
                  <Button
                    size="sm"
                    onClick={handlePromoCode}
                    disabled={promoApplied || !promoCode}
                  >
                    Apply
                  </Button>
                </div>
                {promoApplied && (
                  <p className="text-sm text-primary-600 mt-2">
                    ✓ Promo code applied: 10% off
                  </p>
                )}
                {!promoApplied && (
                  <p className="text-xs text-gray-500 mt-1">
                    Try: PETLOVER10 for 10% off
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.itemCount} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-primary-600 font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between text-primary-600">
                    <span>Promo Discount</span>
                    <span>-{formatPrice(promoDiscount)}</span>
                  </div>
                )}

                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Free Shipping Notice */}
              {shipping > 0 && (
                <div className="mb-6 p-3 bg-secondary-50 dark:bg-secondary-900/20 border border-secondary-200 dark:border-secondary-800 rounded-lg">
                  <p className="text-sm text-secondary-700 dark:text-secondary-400">
                    Add {formatPrice(50 - subtotal)} more to get free shipping!
                  </p>
                </div>
              )}

              {/* Checkout Button */}
              <Button
                size="lg"
                loading={isCheckingOut}
                onClick={handleCheckout}
                className="w-full mb-4"
                leftIcon={<FiCreditCard />}
              >
                {session ? 'Proceed to Checkout' : 'Sign In to Checkout'}
              </Button>

              {/* Security Features */}
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-primary-500" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiTruck className="w-4 h-4 text-primary-500" />
                  <span>Fast & reliable delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiTag className="w-4 h-4 text-primary-500" />
                  <span>Best price guarantee</span>
                </div>
              </div>

              {/* Clear Cart */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (confirm('Are you sure you want to clear your cart?')) {
                      clearCart()
                    }
                  }}
                  className="w-full text-accent-600 hover:text-accent-700 hover:bg-accent-50 dark:hover:bg-accent-900/20"
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}