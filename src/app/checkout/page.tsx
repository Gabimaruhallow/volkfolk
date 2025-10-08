'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Shield, Truck, RotateCcw, Zap, Battery, Gauge, Clock, User } from 'lucide-react'
import Link from 'next/link'

export default function Checkout() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    postalCode: '',
    notes: '',
    consent: false
  })

  const generateOrderId = () => {
    const now = new Date()
    const date = now.toISOString().slice(0, 10).replace(/-/g, '')
    const time = now.toTimeString().slice(0, 5).replace(/:/g, '')
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `VF-${date}-${time}-${random}`
  }

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.phone || !formData.country || 
        !formData.city || !formData.address || !formData.postalCode || !formData.consent) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    
    try {
      const orderId = generateOrderId()
      
      // Save customer data to localStorage for payment page
      localStorage.setItem('customerData', JSON.stringify({
        ...formData,
        orderId
      }))
      
      // Redirect to payment page
      window.location.href = '/payment'
      
    } catch (error) {
      console.error('Order submission failed:', error)
      alert('Failed to process order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-blue-400">VoltFold</div>
            </div>
            <Link 
              href="/" 
              className="text-gray-400 hover:text-blue-400 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Store
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Section */}
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Your Order</h2>
                
                {/* Product Image */}
                <div className="order-image bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-6">
                  <img 
                    src="https://i.imgur.com/79aa9tp.png" 
                    alt="VoltFold Electric Scooter" 
                  />
                </div>
                
                {/* Product Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-400">VoltFold Electric Scooter</h3>
                    <p className="text-gray-400 mt-2">Compact 250W city ride that folds in seconds. Built for daily commutes and tight spaces.</p>
                  </div>
                  
                  {/* Key Features */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Battery className="w-4 h-4 text-blue-400" />
                      <span className="text-sm">60 km Range</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Gauge className="w-4 h-4 text-blue-400" />
                      <span className="text-sm">25 km/h Speed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span className="text-sm">4-6h Charge</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-blue-400" />
                      <span className="text-sm">120 kg Weight</span>
                    </div>
                  </div>
                  
                  {/* Price Summary */}
                  <div className="border-t border-slate-700 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span>Product Price</span>
                      <span>$799.00</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span>Shipping</span>
                      <span className="text-green-400">FREE</span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold text-blue-400">
                      <span>Total</span>
                      <span>$799.00</span>
                    </div>
                  </div>
                  
                  {/* Trust Badges */}
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-slate-700 text-white">
                      <Shield className="w-3 h-3 mr-1" />
                      PayPal Protected
                    </Badge>
                    <Badge variant="secondary" className="bg-slate-700 text-white">
                      <Truck className="w-3 h-3 mr-1" />
                      Tracked Shipping
                    </Badge>
                    <Badge variant="secondary" className="bg-slate-700 text-white">
                      <RotateCcw className="w-3 h-3 mr-1" />
                      12-Month Warranty
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form Section */}
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <span className="ml-2 text-sm">Information</span>
                  </div>
                  <div className="flex-1 h-1 bg-slate-700 mx-4"></div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-slate-700 text-gray-400 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <span className="ml-2 text-sm text-gray-400">Payment</span>
                  </div>
                </div>

                {/* Customer Information Form */}
                <h3 className="text-xl font-semibold mb-4">Customer Information</h3>
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Full Name *</label>
                    <Input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Email *</label>
                    <Input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Phone/WhatsApp *</label>
                    <Input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Country *</label>
                    <Input 
                      type="text" 
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your country"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">City *</label>
                    <Input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your city"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Address Line *</label>
                    <Input 
                      type="text" 
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your address"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Postal Code *</label>
                    <Input 
                      type="text" 
                      value={formData.postalCode}
                      onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                      required 
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Enter your postal code"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1 text-white">Notes (Optional)</label>
                    <Textarea 
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 bg-slate-900 border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-400"
                      placeholder="Any special instructions..."
                    />
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => setFormData({...formData, consent: checked as boolean})}
                      required 
                    />
                    <label htmlFor="consent" className="text-sm text-gray-300">
                      I agree to the Terms & Privacy and consent to be contacted about my order.
                    </label>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white hover:bg-blue-700 font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Processing...' : 'Continue to Payment'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Trust Signals */}
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Why Shop With Us?</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <p className="font-medium">PayPal Protection</p>
                      <p className="text-sm text-gray-400">Your purchase is protected by PayPal's buyer protection</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Truck className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <p className="font-medium">Tracked Shipping</p>
                      <p className="text-sm text-gray-400">Track your order every step of the way</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <RotateCcw className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <p className="font-medium">30-Day Returns</p>
                      <p className="text-sm text-gray-400">Not satisfied? Return within 30 days for a full refund</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}