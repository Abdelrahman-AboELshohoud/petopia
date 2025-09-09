'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  FiArrowRight, 
  FiStar, 
  FiHeart, 
  FiShoppingCart, 
  FiTruck, 
  FiShield, 
  FiHeadphones,
  FiRefreshCw,
  FiClock,
  FiMapPin
} from 'react-icons/fi'
import Button from '@/components/ui/Button'
import { cn, formatPrice } from '@/lib/utils'

// Mock data - In real app, this would come from your API/database
const featuredProducts = [
  {
    id: '1',
    name: 'Premium Dog Food - Chicken & Rice',
    price: 89.99,
    salePrice: 69.99,
    rating: 4.8,
    reviews: 324,
    image: '/api/placeholder/300/300',
    category: 'Food',
    badge: 'Best Seller',
  },
  {
    id: '2',
    name: 'Interactive Cat Toy Tower',
    price: 45.99,
    rating: 4.6,
    reviews: 156,
    image: '/api/placeholder/300/300',
    category: 'Toys',
    badge: 'New',
  },
  {
    id: '3',
    name: 'Luxury Pet Bed - Memory Foam',
    price: 129.99,
    salePrice: 99.99,
    rating: 4.9,
    reviews: 89,
    image: '/api/placeholder/300/300',
    category: 'Beds',
    badge: 'Premium',
  },
  {
    id: '4',
    name: 'Smart Pet Water Fountain',
    price: 79.99,
    rating: 4.7,
    reviews: 203,
    image: '/api/placeholder/300/300',
    category: 'Accessories',
    badge: 'Featured',
  },
]

const categories = [
  {
    name: 'Dogs',
    slug: 'dogs',
    image: '/api/placeholder/400/300',
    productCount: 450,
    color: 'from-primary-500 to-primary-600',
  },
  {
    name: 'Cats',
    slug: 'cats',
    image: '/api/placeholder/400/300',
    productCount: 320,
    color: 'from-secondary-500 to-secondary-600',
  },
  {
    name: 'Birds',
    slug: 'birds',
    image: '/api/placeholder/400/300',
    productCount: 180,
    color: 'from-accent-500 to-accent-600',
  },
  {
    name: 'Fish',
    slug: 'fish',
    image: '/api/placeholder/400/300',
    productCount: 220,
    color: 'from-warm-500 to-warm-600',
  },
]

const features = [
  {
    icon: FiTruck,
    title: 'Free Shipping',
    description: 'On orders over $50',
  },
  {
    icon: FiShield,
    title: 'Quality Guarantee',
    description: '100% authentic products',
  },
  {
    icon: FiHeadphones,
    title: '24/7 Support',
    description: 'Expert pet care advice',
  },
  {
    icon: FiRefreshCw,
    title: 'Easy Returns',
    description: '30-day return policy',
  },
]

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
    {
      title: 'Everything Your Pet Needs',
      subtitle: 'Premium Quality, Happy Pets',
      description: 'Discover our curated collection of high-quality food, toys, accessories, and healthcare products for your beloved companions.',
      cta: 'Shop Now',
      image: '/api/placeholder/800/600',
      bg: 'from-primary-500 to-secondary-500',
    },
    {
      title: 'New Pet Parent?',
      subtitle: 'We\'ve Got You Covered',
      description: 'Get everything you need to welcome your new family member with our starter kits and expert guidance.',
      cta: 'Get Started',
      image: '/api/placeholder/800/600',
      bg: 'from-secondary-500 to-accent-500',
    },
    {
      title: 'Professional Pet Care',
      subtitle: 'Health & Wellness',
      description: 'Keep your pets healthy and happy with our premium healthcare products and professional veterinary recommendations.',
      cta: 'Learn More',
      image: '/api/placeholder/800/600',
      bg: 'from-accent-500 to-warm-500',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000',
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            )}
          >
            <div className={cn('bg-gradient-to-r w-full h-full flex items-center', slide.bg)}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Hero Content */}
                <div className="text-white">
                  <h2 className="text-sm font-medium uppercase tracking-wider mb-4 opacity-90">
                    {slide.subtitle}
                  </h2>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg sm:text-xl mb-8 opacity-90 max-w-lg">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="bg-white text-gray-900 hover:bg-gray-100"
                    >
                      {slide.cta}
                      <FiArrowRight className="ml-2" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white text-white hover:bg-white hover:text-gray-900"
                    >
                      Browse Categories
                    </Button>
                  </div>
                </div>
                
                {/* Hero Image */}
                <div className="relative h-[400px] lg:h-[500px]">
                  <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-sm">
                    {/* Placeholder for hero image */}
                    <div className="w-full h-full bg-white/20 rounded-2xl flex items-center justify-center">
                      <span className="text-white/60 text-sm">Hero Image {index + 1}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={cn(
                'w-3 h-3 rounded-full transition-all duration-300',
                index === currentSlide 
                  ? 'bg-white' 
                  : 'bg-white/50 hover:bg-white/70'
              )}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 hover:transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/50 text-primary-600 rounded-full mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-heading font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find exactly what you need for your furry, feathered, or finned friends
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/shop/${category.slug}`}
                className="group relative h-64 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className={cn('absolute inset-0 bg-gradient-to-t opacity-80', category.color)} />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                  <h3 className="text-2xl font-heading font-bold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-white/90 mb-4">
                    {category.productCount} Products
                  </p>
                  <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium group-hover:bg-white/30 transition-all duration-300">
                    Shop Now
                    <FiArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
                Featured Products
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Handpicked favorites that pets and owners love
              </p>
            </div>
            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              View All
              <FiArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Product Image</span>
                  </div>
                  
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                      {product.badge}
                    </div>
                  )}
                  
                  {/* Actions */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-primary-500 hover:text-white transition-colors duration-200">
                      <FiHeart className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-primary-500 hover:text-white transition-colors duration-200">
                      <FiShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="text-sm text-primary-600 font-medium mb-1">
                    {product.category}
                  </div>
                  <h3 className="font-semibold mb-2 line-clamp-2">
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
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2">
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
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View All Button */}
          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              View All Products
              <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotion Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            🎉 Limited Time Offer!
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Get 25% off on all premium pet food brands
          </p>
          <p className="text-lg mb-8 opacity-80">
            Use code <span className="bg-white/20 px-3 py-1 rounded-full font-mono font-bold">PETFOOD25</span> at checkout
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              Shop Pet Food
            </Button>
            <div className="flex items-center gap-2 text-white/90">
              <FiClock className="w-5 h-5" />
              <span>Offer ends in 3 days</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">
                Why Pet Parents Choose Petopia
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                    <FiShield className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Trusted Quality</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      We carefully vet every product to ensure it meets our high standards for pet safety and quality.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                    <FiHeadphones className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Expert Support</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Our team of pet care experts is always ready to help you find the perfect products for your pets.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                    <FiMapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Local Community</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      We're proud to serve pet families in our community with personalized service and local expertise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/50 dark:to-secondary-900/50 rounded-2xl flex items-center justify-center">
                <span className="text-gray-500 text-lg">Happy Pets Image</span>
              </div>
              
              {/* Floating stats */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                <div className="text-2xl font-bold text-primary-600">10K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Customers</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                <div className="text-2xl font-bold text-secondary-600">4.9★</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}