// User types
export interface User {
  id: string
  name: string
  email: string
  image?: string
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}

// Product types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  category: Category
  brand: string
  stock: number
  rating: number
  reviewCount: number
  tags: string[]
  features: string[]
  specifications: Record<string, string>
  isActive: boolean
  isFeatured: boolean
  createdAt: Date
  updatedAt: Date
}

// Category types
export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  parentId?: string
  children?: Category[]
  productCount: number
  isActive: boolean
}

// Cart types
export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedOptions?: Record<string, string>
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

// Order types
export interface OrderItem {
  id: string
  product: Product
  quantity: number
  price: number
  selectedOptions?: Record<string, string>
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  subtotal: number
  tax: number
  shipping: number
  discount?: number
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  trackingNumber?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Address types
export interface Address {
  id?: string
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
}

// Review types
export interface Review {
  id: string
  userId: string
  productId: string
  user: Pick<User, 'name' | 'image'>
  rating: number
  title: string
  comment: string
  images?: string[]
  helpful: number
  verified: boolean
  createdAt: Date
  updatedAt: Date
}

// Wishlist types
export interface WishlistItem {
  id: string
  userId: string
  productId: string
  product: Product
  createdAt: Date
}

// Filter types
export interface ProductFilters {
  category?: string[]
  priceRange?: {
    min: number
    max: number
  }
  brand?: string[]
  rating?: number
  inStock?: boolean
  onSale?: boolean
  sortBy?: 'name' | 'price' | 'rating' | 'newest' | 'featured'
  sortOrder?: 'asc' | 'desc'
}

// Search types
export interface SearchResult {
  products: Product[]
  categories: Category[]
  total: number
  query: string
  filters: ProductFilters
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Form types
export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface NewsletterForm {
  email: string
}

// Theme types
export type Theme = 'light' | 'dark'

// Navigation types
export interface NavItem {
  name: string
  href: string
  icon?: any
  children?: NavItem[]
  badge?: string | number
}

// Modal types
export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

// Toast types
export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}