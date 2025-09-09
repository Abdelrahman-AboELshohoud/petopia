'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { 
  FiUsers, 
  FiPackage, 
  FiShoppingBag,
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiEye,
  FiEdit,
  FiTrash2,
  FiPlus
} from 'react-icons/fi'
import Button from '@/components/ui/Button'
import { formatPrice, formatDate, cn } from '@/lib/utils'

// Mock admin data
const stats = [
  {
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1%',
    trend: 'up',
    icon: FiDollarSign,
    color: 'text-green-600 bg-green-100',
  },
  {
    title: 'Orders',
    value: '1,234',
    change: '+12.5%',
    trend: 'up',
    icon: FiShoppingBag,
    color: 'text-primary-600 bg-primary-100',
  },
  {
    title: 'Products',
    value: '456',
    change: '+5.2%',
    trend: 'up',
    icon: FiPackage,
    color: 'text-secondary-600 bg-secondary-100',
  },
  {
    title: 'Users',
    value: '8,912',
    change: '-2.1%',
    trend: 'down',
    icon: FiUsers,
    color: 'text-accent-600 bg-accent-100',
  },
]

const recentOrders = [
  {
    id: 'ORD-001',
    customer: 'John Doe',
    email: 'john@example.com',
    total: 89.99,
    status: 'completed',
    date: new Date('2024-01-25'),
  },
  {
    id: 'ORD-002',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    total: 156.45,
    status: 'processing',
    date: new Date('2024-01-24'),
  },
  {
    id: 'ORD-003',
    customer: 'Mike Johnson',
    email: 'mike@example.com',
    total: 78.30,
    status: 'shipped',
    date: new Date('2024-01-24'),
  },
]

const topProducts = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    sales: 245,
    revenue: 16915.55,
    stock: 45,
  },
  {
    id: '2',
    name: 'Interactive Cat Toy Tower',
    sales: 189,
    revenue: 8684.11,
    stock: 23,
  },
  {
    id: '3',
    name: 'Luxury Pet Bed - Memory Foam',
    sales: 156,
    revenue: 15599.44,
    stock: 12,
  },
]

const statusConfig = {
  completed: { color: 'text-green-600 bg-green-100', label: 'Completed' },
  processing: { color: 'text-secondary-600 bg-secondary-100', label: 'Processing' },
  shipped: { color: 'text-primary-600 bg-primary-100', label: 'Shipped' },
  cancelled: { color: 'text-accent-600 bg-accent-100', label: 'Cancelled' },
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (status === 'unauthenticated' || (session?.user as any)?.role !== 'admin') {
    router.push('/auth/signin')
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Admin Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Welcome back, {session?.user?.name}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/')}
              >
                View Store
              </Button>
              <Button
                size="sm"
                leftIcon={<FiPlus />}
              >
                Add Product
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {stat.trend === 'up' ? (
                  <FiTrendingUp className="w-4 h-4 text-green-500 mr-1" />
                ) : (
                  <FiTrendingDown className="w-4 h-4 text-red-500 mr-1" />
                )}
                <span className={cn(
                  'text-sm font-medium',
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                )}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                  from last month
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                Recent Orders
              </h2>
              <Link
                href="/admin/orders"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                View all
              </Link>
            </div>

            <div className="space-y-4">
              {recentOrders.map((order) => {
                const statusInfo = statusConfig[order.status as keyof typeof statusConfig]
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {order.id}
                        </h3>
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          statusInfo.color
                        )}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {order.customer} • {order.email}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(order.date)}
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                Top Products
              </h2>
              <Link
                href="/admin/products"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                View all
              </Link>
            </div>

            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-8 bg-primary-500 rounded-full opacity-80" style={{
                      opacity: 1 - (index * 0.3)
                    }} />
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {product.sales} sales • Stock: {product.stock}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatPrice(product.revenue)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Revenue
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-6">
            Quick Actions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex-col gap-2"
              onClick={() => router.push('/admin/products')}
            >
              <FiPackage className="w-6 h-6" />
              Manage Products
            </Button>
            
            <Button
              variant="outline"
              className="h-20 flex-col gap-2"
              onClick={() => router.push('/admin/orders')}
            >
              <FiShoppingBag className="w-6 h-6" />
              View Orders
            </Button>
            
            <Button
              variant="outline"
              className="h-20 flex-col gap-2"
              onClick={() => router.push('/admin/users')}
            >
              <FiUsers className="w-6 h-6" />
              Manage Users
            </Button>
            
            <Button
              variant="outline"
              className="h-20 flex-col gap-2"
            >
              <FiTrendingUp className="w-6 h-6" />
              View Analytics
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}