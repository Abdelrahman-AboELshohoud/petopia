'use client'

import { useState, useEffect, useMemo } from 'react'
import { 
  FiGrid, 
  FiList, 
  FiSearch,
  FiChevronDown,
  FiFilter
} from 'react-icons/fi'
import { Product, ProductFilters as FilterType, Category } from '@/types'
import { cn, debounce } from '@/lib/utils'
import ProductCard from '@/components/product/ProductCard'
import ProductFilters from '@/components/filters/ProductFilters'
import Button from '@/components/ui/Button'

// Mock data - In real app, this would come from your API
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    description: 'High-quality dog food made with real chicken and rice.',
    price: 89.99,
    salePrice: 69.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'dogs', name: 'Dogs', slug: 'dogs', productCount: 450, isActive: true },
    brand: 'PetNutrition Pro',
    stock: 25,
    rating: 4.8,
    reviewCount: 324,
    tags: ['premium', 'chicken', 'rice'],
    features: ['High protein', 'Natural ingredients', 'Grain-free option'],
    specifications: { 'Weight': '15 lbs', 'Life Stage': 'Adult', 'Breed Size': 'All sizes' },
    isActive: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Interactive Cat Toy Tower',
    description: 'Multi-level interactive toy to keep your cat entertained.',
    price: 45.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'cats', name: 'Cats', slug: 'cats', productCount: 320, isActive: true },
    brand: 'PlayTime Plus',
    stock: 15,
    rating: 4.6,
    reviewCount: 156,
    tags: ['interactive', 'entertainment', 'exercise'],
    features: ['Multiple levels', 'Durable construction', 'Easy assembly'],
    specifications: { 'Height': '24 inches', 'Material': 'Plastic & Wood', 'Age': 'All ages' },
    isActive: true,
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Luxury Pet Bed - Memory Foam',
    description: 'Orthopedic memory foam bed for ultimate comfort.',
    price: 129.99,
    salePrice: 99.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'dogs', name: 'Dogs', slug: 'dogs', productCount: 450, isActive: true },
    brand: 'ComfortPet',
    stock: 8,
    rating: 4.9,
    reviewCount: 89,
    tags: ['luxury', 'memory foam', 'orthopedic'],
    features: ['Memory foam', 'Washable cover', 'Non-slip bottom'],
    specifications: { 'Size': 'Large', 'Dimensions': '36x24 inches', 'Thickness': '4 inches' },
    isActive: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Smart Pet Water Fountain',
    description: 'Automated water fountain with filtration system.',
    price: 79.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'cats', name: 'Cats', slug: 'cats', productCount: 320, isActive: true },
    brand: 'HydroTech',
    stock: 12,
    rating: 4.7,
    reviewCount: 203,
    tags: ['smart', 'fountain', 'filtration'],
    features: ['Auto-refill', 'LED indicators', '3-stage filtration'],
    specifications: { 'Capacity': '2.5 liters', 'Power': 'USB-C', 'Filter life': '30 days' },
    isActive: true,
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    name: 'Bird Cage Deluxe Set',
    description: 'Complete cage setup for small to medium birds.',
    price: 159.99,
    salePrice: 139.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'birds', name: 'Birds', slug: 'birds', productCount: 180, isActive: true },
    brand: 'AvianHome',
    stock: 6,
    rating: 4.5,
    reviewCount: 67,
    tags: ['cage', 'deluxe', 'complete set'],
    features: ['Easy cleaning', 'Multiple perches', 'Food & water dishes'],
    specifications: { 'Size': '30x18x36 inches', 'Bar spacing': '1/2 inch', 'Material': 'Powder-coated steel' },
    isActive: true,
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    name: 'Aquarium Filter System Pro',
    description: 'Advanced filtration system for freshwater aquariums.',
    price: 199.99,
    images: ['/api/placeholder/400/400'],
    category: { id: 'fish', name: 'Fish', slug: 'fish', productCount: 220, isActive: true },
    brand: 'AquaClean',
    stock: 10,
    rating: 4.8,
    reviewCount: 145,
    tags: ['filter', 'aquarium', 'advanced'],
    features: ['3-stage filtration', 'Quiet operation', 'UV sterilizer'],
    specifications: { 'Tank size': 'Up to 75 gallons', 'Flow rate': '350 GPH', 'Power': '25W' },
    isActive: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const mockCategories: Category[] = [
  { id: 'dogs', name: 'Dogs', slug: 'dogs', productCount: 450, isActive: true },
  { id: 'cats', name: 'Cats', slug: 'cats', productCount: 320, isActive: true },
  { id: 'birds', name: 'Birds', slug: 'birds', productCount: 180, isActive: true },
  { id: 'fish', name: 'Fish', slug: 'fish', productCount: 220, isActive: true },
]

const mockBrands = ['PetNutrition Pro', 'PlayTime Plus', 'ComfortPet', 'HydroTech', 'AvianHome', 'AquaClean']

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'name', label: 'Name A-Z' },
  { value: 'price', label: 'Price: Low to High' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
]

export default function ShopPage() {
  const [products] = useState<Product[]>(mockProducts)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  const [filters, setFilters] = useState<FilterType>({
    sortBy: 'featured',
    sortOrder: 'desc',
  })

  // Debounced search
  const debouncedSearch = useMemo(
    () => debounce((query: string) => setSearchQuery(query), 300),
    []
  )

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value)
  }

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Category filter
    if (filters.category?.length) {
      filtered = filtered.filter(product =>
        filters.category!.includes(product.category.id)
      )
    }

    // Brand filter
    if (filters.brand?.length) {
      filtered = filtered.filter(product =>
        filters.brand!.includes(product.brand)
      )
    }

    // Price range filter
    if (filters.priceRange) {
      filtered = filtered.filter(product => {
        const price = product.salePrice || product.price
        return price >= (filters.priceRange!.min || 0) && 
               price <= (filters.priceRange!.max || Infinity)
      })
    }

    // Rating filter
    if (filters.rating) {
      filtered = filtered.filter(product => product.rating >= filters.rating!)
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0)
    }

    // Sale filter
    if (filters.onSale) {
      filtered = filtered.filter(product => !!product.salePrice)
    }

    // Sort products
    filtered.sort((a, b) => {
      const order = filters.sortOrder === 'asc' ? 1 : -1
      
      switch (filters.sortBy) {
        case 'name':
          return order * a.name.localeCompare(b.name)
        case 'price':
          const priceA = a.salePrice || a.price
          const priceB = b.salePrice || b.price
          return order * (priceA - priceB)
        case 'rating':
          return order * (b.rating - a.rating)
        case 'newest':
          return order * (b.createdAt.getTime() - a.createdAt.getTime())
        case 'featured':
        default:
          if (a.isFeatured && !b.isFeatured) return -1
          if (!a.isFeatured && b.isFeatured) return 1
          return order * (b.rating - a.rating)
      }
    })

    return filtered
  }, [products, searchQuery, filters])

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, filters])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            Pet Shop
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Discover amazing products for your beloved pets
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters
              filters={filters}
              onFiltersChange={setFilters}
              categories={mockCategories}
              brands={mockBrands}
              isOpen={isFiltersOpen}
              onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              resultCount={filteredProducts.length}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Controls */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
              {/* Search Bar */}
              <div className="relative mb-4">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                />
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* View Mode Toggle */}
                  <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={cn(
                        'p-2 transition-colors duration-200',
                        viewMode === 'grid'
                          ? 'bg-primary-500 text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      )}
                      aria-label="Grid view"
                    >
                      <FiGrid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={cn(
                        'p-2 transition-colors duration-200',
                        viewMode === 'list'
                          ? 'bg-primary-500 text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      )}
                      aria-label="List view"
                    >
                      <FiList className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {filteredProducts.length} products found
                  </span>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={`${filters.sortBy}-${filters.sortOrder}`}
                    onChange={(e) => {
                      const [sortBy, sortOrder] = e.target.value.split('-')
                      setFilters(prev => ({
                        ...prev,
                        sortBy: sortBy as any,
                        sortOrder: sortOrder as 'asc' | 'desc'
                      }))
                    }}
                    className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={`${option.value}-desc`}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {paginatedProducts.length > 0 ? (
              <>
                <div className={cn(
                  'grid gap-6 mb-8',
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1'
                )}>
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      className={viewMode === 'list' ? 'flex-row' : ''}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={cn(
                          'px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
                          currentPage === i + 1
                            ? 'bg-primary-500 text-white'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                        )}
                      >
                        {i + 1}
                      </button>
                    ))}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search criteria or filters
                </p>
                <Button onClick={() => { setFilters({ sortBy: 'featured', sortOrder: 'desc' }); setSearchQuery('') }}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}