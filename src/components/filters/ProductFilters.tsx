'use client'

import { useState, useEffect } from 'react'
import { 
  FiFilter, 
  FiX, 
  FiChevronDown,
  FiChevronUp,
  FiSearch
} from 'react-icons/fi'
import { ProductFilters as FilterType, Category } from '@/types'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

interface ProductFiltersProps {
  filters: FilterType
  onFiltersChange: (filters: FilterType) => void
  categories: Category[]
  brands: string[]
  isOpen: boolean
  onToggle: () => void
  resultCount?: number
}

export default function ProductFilters({
  filters,
  onFiltersChange,
  categories,
  brands,
  isOpen,
  onToggle,
  resultCount
}: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    brand: false,
    rating: false,
    features: false,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const updateFilters = (updates: Partial<FilterType>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const clearFilters = () => {
    onFiltersChange({
      sortBy: 'featured',
      sortOrder: 'desc',
    })
  }

  const hasActiveFilters = Boolean(
    filters.category?.length ||
    filters.brand?.length ||
    filters.priceRange ||
    filters.rating ||
    filters.inStock ||
    filters.onSale
  )

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggle}
            leftIcon={<FiFilter />}
          >
            Filters
          </Button>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
            >
              Clear All
            </Button>
          )}
        </div>
        
        {resultCount !== undefined && (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {resultCount} products
          </span>
        )}
      </div>

      {/* Filter Panel */}
      <div className={cn(
        'lg:block',
        isOpen ? 'block' : 'hidden'
      )}>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
          {/* Filter Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Filters</h3>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                >
                  Clear All
                </Button>
              )}
              <button
                onClick={onToggle}
                className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <button
              onClick={() => toggleSection('category')}
              className="flex items-center justify-between w-full text-left font-medium mb-3"
            >
              <span>Category</span>
              {expandedSections.category ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            
            {expandedSections.category && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {categories.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={filters.category?.includes(category.id) || false}
                      onChange={(e) => {
                        const currentCategories = filters.category || []
                        if (e.target.checked) {
                          updateFilters({ 
                            category: [...currentCategories, category.id] 
                          })
                        } else {
                          updateFilters({ 
                            category: currentCategories.filter(id => id !== category.id) 
                          })
                        }
                      }}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="flex-1">{category.name}</span>
                    <span className="text-xs text-gray-500">
                      {category.productCount}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div>
            <button
              onClick={() => toggleSection('price')}
              className="flex items-center justify-between w-full text-left font-medium mb-3"
            >
              <span>Price Range</span>
              {expandedSections.price ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            
            {expandedSections.price && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange?.min || ''}
                    onChange={(e) => updateFilters({
                      priceRange: {
                        ...filters.priceRange,
                        min: Number(e.target.value) || 0
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange?.max || ''}
                    onChange={(e) => updateFilters({
                      priceRange: {
                        ...filters.priceRange,
                        max: Number(e.target.value) || 1000
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                  />
                </div>
                
                {/* Quick price ranges */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Under $25', min: 0, max: 25 },
                    { label: '$25 - $50', min: 25, max: 50 },
                    { label: '$50 - $100', min: 50, max: 100 },
                    { label: 'Over $100', min: 100, max: 1000 },
                  ].map((range) => (
                    <button
                      key={range.label}
                      onClick={() => updateFilters({
                        priceRange: { min: range.min, max: range.max }
                      })}
                      className="text-xs px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-colors"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Brands */}
          <div>
            <button
              onClick={() => toggleSection('brand')}
              className="flex items-center justify-between w-full text-left font-medium mb-3"
            >
              <span>Brand</span>
              {expandedSections.brand ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            
            {expandedSections.brand && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={filters.brand?.includes(brand) || false}
                      onChange={(e) => {
                        const currentBrands = filters.brand || []
                        if (e.target.checked) {
                          updateFilters({ 
                            brand: [...currentBrands, brand] 
                          })
                        } else {
                          updateFilters({ 
                            brand: currentBrands.filter(b => b !== brand) 
                          })
                        }
                      }}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Rating */}
          <div>
            <button
              onClick={() => toggleSection('rating')}
              className="flex items-center justify-between w-full text-left font-medium mb-3"
            >
              <span>Rating</span>
              {expandedSections.rating ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            
            {expandedSections.rating && (
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded"
                  >
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.rating === rating}
                      onChange={() => updateFilters({ rating })}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span>{rating}+ Stars</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Quick Filters */}
          <div>
            <h4 className="font-medium mb-3">Quick Filters</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                <input
                  type="checkbox"
                  checked={filters.inStock || false}
                  onChange={(e) => updateFilters({ inStock: e.target.checked })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span>In Stock Only</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                <input
                  type="checkbox"
                  checked={filters.onSale || false}
                  onChange={(e) => updateFilters({ onSale: e.target.checked })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span>On Sale</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}