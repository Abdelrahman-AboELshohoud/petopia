'use client'

import Link from 'next/link'
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiHeart
} from 'react-icons/fi'
import Logo from '@/components/ui/Logo'
import Button from '@/components/ui/Button'
import { useState } from 'react'

const footerLinks = {
  shop: {
    title: 'Shop',
    links: [
      { name: 'All Products', href: '/shop' },
      { name: 'Dogs', href: '/shop/dogs' },
      { name: 'Cats', href: '/shop/cats' },
      { name: 'Birds', href: '/shop/birds' },
      { name: 'Fish', href: '/shop/fish' },
      { name: 'Small Pets', href: '/shop/small-pets' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { name: 'Help Center', href: '/help' },
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns', href: '/returns' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'Track Order', href: '/track-order' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Refund Policy', href: '/refunds' },
    ],
  },
}

const socialLinks = [
  { name: 'Facebook', href: '#', icon: FiFacebook },
  { name: 'Twitter', href: '#', icon: FiTwitter },
  { name: 'Instagram', href: '#', icon: FiInstagram },
  { name: 'YouTube', href: '#', icon: FiYoutube },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email)
      setIsSubscribed(true)
      setEmail('')
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-heading font-bold text-white mb-2">
              Stay Updated with Pet Care Tips!
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter and get exclusive offers, pet care guides, and the latest updates on new products.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-500 transition-all duration-200"
                required
              />
              <Button
                type="submit"
                variant="outline"
                className="bg-white text-primary-600 border-white hover:bg-gray-50 whitespace-nowrap"
              >
                {isSubscribed ? '✓ Subscribed!' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Logo size="lg" className="mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
              Your trusted companion for all things pets. We provide high-quality products, expert advice, and everything you need to keep your furry friends happy and healthy.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <FiMapPin className="w-4 h-4 text-primary-500" />
                <span>123 Pet Street, Animal City, AC 12345</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <FiPhone className="w-4 h-4 text-primary-500" />
                <span>(555) 123-PETS</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <FiMail className="w-4 h-4 text-primary-500" />
                <span>hello@petopia.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="p-2 bg-gray-200 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-heading font-semibold text-gray-900 dark:text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods & Certifications */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-6">
              <span className="text-sm text-gray-600 dark:text-gray-400">We Accept:</span>
              <div className="flex items-center space-x-3">
                {/* Payment method placeholders */}
                <div className="w-8 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-8 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-8 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-8 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <span className="text-sm text-gray-600 dark:text-gray-400">Certified By:</span>
              <div className="flex items-center space-x-3">
                {/* Certification badges placeholders */}
                <div className="w-12 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-12 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} Petopia. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
              <span>Made with</span>
              <FiHeart className="w-4 h-4 text-accent-500 fill-current" />
              <span>for pet lovers everywhere</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}