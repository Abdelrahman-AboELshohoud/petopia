'use client'

import { useState } from 'react'
import { 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiClock,
  FiSend,
  FiMessageCircle,
  FiHeadphones,
  FiShoppingBag
} from 'react-icons/fi'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const contactMethods = [
  {
    icon: FiPhone,
    title: 'Call Us',
    description: 'Speak with our pet care experts',
    contact: '(555) 123-PETS',
    action: 'Call now',
    availability: 'Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-6PM',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: FiMail,
    title: 'Email Support',
    description: 'Get detailed help via email',
    contact: 'support@petopia.com',
    action: 'Send email',
    availability: 'Response within 24 hours',
    color: 'from-secondary-500 to-secondary-600',
  },
  {
    icon: FiMessageCircle,
    title: 'Live Chat',
    description: 'Instant help from our team',
    contact: 'Available on website',
    action: 'Start chat',
    availability: 'Mon-Fri: 9AM-7PM',
    color: 'from-accent-500 to-accent-600',
  },
]

const faqs = [
  {
    category: 'Shipping',
    icon: FiShoppingBag,
    questions: [
      'How long does shipping take?',
      'Do you offer free shipping?',
      'Can I track my order?',
      'International shipping options?',
    ],
  },
  {
    category: 'Support',
    icon: FiHeadphones,
    questions: [
      'Return & exchange policy',
      'Product recommendations',
      'Account & order help',
      'Technical support',
    ],
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        category: 'general',
      })
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">
              We're Here to Help
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Have questions about our products, need expert pet advice, or want to share feedback? Our team of pet care specialists is ready to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="relative p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={cn(
                  'absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-10 rounded-full transform translate-x-8 -translate-y-8',
                  method.color
                )} />
                
                <div className={cn(
                  'inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br text-white rounded-xl mb-6',
                  method.color
                )}>
                  <method.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {method.description}
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {method.contact}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  {method.availability}
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  {method.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Office Info */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                Send us a Message
              </h2>
              
              {submitted ? (
                <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-400 p-6 rounded-lg text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/50 text-primary-600 rounded-full mb-4">
                    <FiSend className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Message Sent!</h3>
                  <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="product">Product Question</option>
                        <option value="order">Order Support</option>
                        <option value="return">Returns & Exchanges</option>
                        <option value="partnership">Partnership</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Brief subject line"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    loading={isSubmitting}
                    size="lg"
                    className="w-full"
                    leftIcon={<FiSend />}
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Office Info and Map */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                Visit Our Store
              </h2>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                      <FiMapPin className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Address</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        123 Pet Street<br />
                        Animal City, AC 12345<br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-secondary-100 dark:bg-secondary-900/50 rounded-lg flex items-center justify-center">
                      <FiClock className="w-6 h-6 text-secondary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Store Hours</h3>
                      <div className="text-gray-600 dark:text-gray-400 space-y-1">
                        <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                        <p>Saturday: 9:00 AM - 7:00 PM</p>
                        <p>Sunday: 10:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-100 dark:bg-accent-900/50 rounded-lg flex items-center justify-center">
                      <FiPhone className="w-6 h-6 text-accent-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Phone & Email</h3>
                      <div className="text-gray-600 dark:text-gray-400 space-y-1">
                        <p>(555) 123-PETS</p>
                        <p>info@petopia.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-xl h-64 flex items-center justify-center">
                <div className="text-center">
                  <FiMapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Interactive Map</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Quick Help
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Looking for immediate answers? Check out our most common questions or browse our help center.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((category, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {category.questions.map((question, qIndex) => (
                    <li key={qIndex}>
                      <button className="text-left text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">
                        {question}
                      </button>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="mt-4 w-full">
                  View All {category.category} FAQs
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}