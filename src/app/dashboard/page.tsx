'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { 
  FiUser, 
  FiPackage, 
  FiHeart,
  FiCreditCard,
  FiSettings,
  FiShoppingBag,
  FiClock,
  FiTruck,
  FiCheckCircle,
  FiEdit
} from 'react-icons/fi'
import Button from '@/components/ui/Button'
import { formatPrice, formatDate, cn } from '@/lib/utils'

// Mock data - In real app, this would come from your API
const mockOrders = [
  {
    id: 'ORD-001',
    date: new Date('2024-01-15'),
    status: 'delivered',
    total: 89.99,
    items: [
      { name: 'Premium Dog Food - Chicken & Rice', quantity: 1, price: 69.99 },
      { name: 'Dog Toy Set', quantity: 2, price: 10.00 },
    ],
    trackingNumber: 'TRK123456789',
  },
  {
    id: 'ORD-002',
    date: new Date('2024-01-20'),
    status: 'shipped',
    total: 45.99,
    items: [
      { name: 'Interactive Cat Toy Tower', quantity: 1, price: 45.99 },
    ],
    trackingNumber: 'TRK987654321',
  },
  {
    id: 'ORD-003',
    date: new Date('2024-01-25'),
    status: 'processing',
    total: 129.99,
    items: [
      { name: 'Luxury Pet Bed - Memory Foam', quantity: 1, price: 99.99 },
      { name: 'Pet Blanket', quantity: 1, price: 30.00 },
    ],
  },
]

const mockWishlist = [
  {
    id: '1',
    name: 'Premium Cat Food - Salmon',
    price: 59.99,
    salePrice: 49.99,
    image: '/api/placeholder/200/200',
    inStock: true,
  },
  {
    id: '2', 
    name: 'Automatic Pet Feeder',
    price: 89.99,
    image: '/api/placeholder/200/200',
    inStock: false,
  },
]

const statusConfig = {
  processing: { color: 'text-secondary-600 bg-secondary-100', icon: FiClock, label: 'Processing' },
  shipped: { color: 'text-primary-600 bg-primary-100', icon: FiTruck, label: 'Shipped' },
  delivered: { color: 'text-green-600 bg-green-100', icon: FiCheckCircle, label: 'Delivered' },
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    router.push('/auth/signin')
    return null
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FiUser },
    { id: 'orders', label: 'Orders', icon: FiPackage },
    { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
    { id: 'profile', label: 'Profile', icon: FiSettings },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {session?.user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your orders, wishlist, and account settings
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
              {/* User Info */}
              <div className="text-center mb-6">
                {session?.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    className="w-20 h-20 rounded-full mx-auto mb-4"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-600">
                      {session?.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {session?.user?.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {session?.user?.email}
                </p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors duration-200',
                      activeTab === tab.id
                        ? 'bg-primary-50 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                        <FiPackage className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {mockOrders.length}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/50 rounded-lg flex items-center justify-center">
                        <FiHeart className="w-6 h-6 text-secondary-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {mockWishlist.length}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Wishlist Items</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/50 rounded-lg flex items-center justify-center">
                        <FiCreditCard className="w-6 h-6 text-accent-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatPrice(mockOrders.reduce((sum, order) => sum + order.total, 0))}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                      Recent Orders
                    </h2>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('orders')}
                    >
                      View All
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {mockOrders.slice(0, 3).map((order) => {
                      const statusInfo = statusConfig[order.status as keyof typeof statusConfig]
                      return (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                              <FiShoppingBag className="w-5 h-5 text-primary-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                Order {order.id}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {formatDate(order.date)} • {formatPrice(order.total)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium', statusInfo.color)}>
                              <statusInfo.icon className="w-3 h-3" />
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-6">
                  Order History
                </h2>
                
                <div className="space-y-6">
                  {mockOrders.map((order) => {
                    const statusInfo = statusConfig[order.status as keyof typeof statusConfig]
                    return (
                      <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              Order {order.id}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Placed on {formatDate(order.date)}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className={cn('inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium', statusInfo.color)}>
                              <statusInfo.icon className="w-4 h-4" />
                              {statusInfo.label}
                            </span>
                            {order.trackingNumber && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Tracking: {order.trackingNumber}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">
                                {item.name} × {item.quantity}
                              </span>
                              <span className="font-medium text-gray-900 dark:text-white">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            Total: {formatPrice(order.total)}
                          </span>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            {order.status === 'delivered' && (
                              <Button variant="outline" size="sm">
                                Reorder
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-6">
                  Your Wishlist
                </h2>
                
                {mockWishlist.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockWishlist.map((item) => (
                      <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            <span className="text-xs text-gray-500">Image</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-2 mb-2">
                              {item.salePrice ? (
                                <>
                                  <span className="font-bold text-accent-600">
                                    {formatPrice(item.salePrice)}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    {formatPrice(item.price)}
                                  </span>
                                </>
                              ) : (
                                <span className="font-bold text-gray-900 dark:text-white">
                                  {formatPrice(item.price)}
                                </span>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                disabled={!item.inStock}
                                className={!item.inStock ? 'opacity-50 cursor-not-allowed' : ''}
                              >
                                {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                              </Button>
                              <Button variant="outline" size="sm">
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FiHeart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Your wishlist is empty
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Save items you love for later by adding them to your wishlist
                    </p>
                    <Button onClick={() => router.push('/shop')}>
                      Start Shopping
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-6">
                  Profile Settings
                </h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={session?.user?.name || ''}
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue={session?.user?.email || ''}
                        className="input-field"
                        disabled
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 123-4567"
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        className="input-field"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button leftIcon={<FiEdit />}>
                      Update Profile
                    </Button>
                    <Button variant="outline">
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}