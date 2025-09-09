'use client'

import Image from 'next/image'
import { 
  FiHeart, 
  FiShield, 
  FiAward,
  FiUsers,
  FiTruck,
  FiPhone,
  FiMail,
  FiMapPin
} from 'react-icons/fi'
import Button from '@/components/ui/Button'

const stats = [
  { label: 'Happy Customers', value: '50K+', icon: FiUsers },
  { label: 'Products Sold', value: '200K+', icon: FiAward },
  { label: 'Years of Service', value: '10+', icon: FiShield },
  { label: 'Cities Served', value: '100+', icon: FiTruck },
]

const team = [
  {
    name: 'Sarah Johnson',
    role: 'Founder & CEO',
    bio: 'Veterinarian with 15+ years experience, passionate about pet health and wellness.',
    image: '/api/placeholder/300/300',
  },
  {
    name: 'Mike Chen',
    role: 'Head of Operations',
    bio: 'Former retail expert specializing in premium pet product sourcing and quality.',
    image: '/api/placeholder/300/300',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Customer Care Director',
    bio: 'Animal behaviorist dedicated to helping pet parents find the perfect solutions.',
    image: '/api/placeholder/300/300',
  },
  {
    name: 'David Kim',
    role: 'Product Specialist',
    bio: 'Pet nutrition expert ensuring we stock only the healthiest options for your pets.',
    image: '/api/placeholder/300/300',
  },
]

const values = [
  {
    icon: FiHeart,
    title: 'Pet-First Philosophy',
    description: 'Every decision we make is centered around what\'s best for your beloved pets\' health, happiness, and well-being.',
  },
  {
    icon: FiShield,
    title: 'Quality Assurance',
    description: 'We rigorously test and vet every product to ensure it meets our high standards for safety and effectiveness.',
  },
  {
    icon: FiUsers,
    title: 'Community Focus',
    description: 'We believe in building a supportive community of pet parents who share knowledge and experiences.',
  },
  {
    icon: FiAward,
    title: 'Expert Guidance',
    description: 'Our team of veterinarians and pet specialists provide trusted advice to help you make informed decisions.',
  },
]

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                Dedicated to Your Pet's Happiness
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Since 2014, Petopia has been more than just a pet store. We're a community of passionate pet lovers committed to providing the highest quality products and expert guidance to help your furry, feathered, and finned friends live their best lives.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg">
                  Shop Our Products
                </Button>
                <Button variant="outline" size="lg">
                  Contact Our Experts
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/50 dark:to-secondary-900/50 rounded-2xl flex items-center justify-center">
                <span className="text-gray-500 text-lg">About Us Hero Image</span>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                <div className="text-2xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                <div className="text-2xl font-bold text-secondary-600">50K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Pets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/50 text-primary-600 rounded-full mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-square bg-gradient-to-br from-warm-100 to-accent-100 dark:from-warm-900/50 dark:to-accent-900/50 rounded-2xl flex items-center justify-center">
                <span className="text-gray-500 text-lg">Our Story Image</span>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  Petopia started with a simple mission: to make premium pet care accessible to every pet parent. Founded by Dr. Sarah Johnson, a veterinarian who saw too many pets suffering from low-quality products, we set out to curate only the best.
                </p>
                <p>
                  What began as a small local store has grown into a trusted online destination, but our core values remain unchanged. Every product we sell is personally tested by our team, and we maintain relationships with ethical manufacturers who share our commitment to pet welfare.
                </p>
                <p>
                  Today, we're proud to serve pet families across the country, providing not just products, but education, support, and a community where pet love thrives.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="outline">
                  Learn More About Our Mission
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              These core principles guide everything we do and every decision we make at Petopia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/50 text-primary-600 rounded-lg mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our passionate team of pet experts is here to help you and your pets live better together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="aspect-square bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Team Photo</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            Ready to Join Our Pet-Loving Community?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discover premium products, expert advice, and a community that truly cares about your pets' well-being.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              Start Shopping
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-gray-900"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}