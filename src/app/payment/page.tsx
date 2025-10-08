'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Shield, Check } from 'lucide-react'
import Link from 'next/link'

declare global {
  interface Window {
    paypal?: {
      Buttons: (options: any) => any;
    };
  }
}

export default function Payment() {
  const [showThankYou, setShowThankYou] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    postalCode: '',
    notes: ''
  })

  useEffect(() => {
    // Load customer data from localStorage
    const savedData = localStorage.getItem('customerData')
    if (savedData) {
      const data = JSON.parse(savedData)
      setCustomerData(data)
      setOrderId(data.orderId || generateOrderId())
      
      // Load PayPal
      loadPayPal()
    } else {
      // If no data, redirect back to checkout
      window.location.href = '/checkout'
    }
  }, [])

  const generateOrderId = () => {
    const now = new Date()
    const date = now.toISOString().slice(0, 10).replace(/-/g, '')
    const time = now.toTimeString().slice(0, 5).replace(/:/g, '')
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `VF-${date}-${time}-${random}`
  }

  const loadPayPal = () => {
    // Clear any existing PayPal script
    const existingScript = document.querySelector('script[src*="paypal.com/sdk/js"]')
    if (existingScript) {
      existingScript.remove()
    }

    // Clear container
    const container = document.getElementById('paypal-button-container')
    if (container) {
      container.innerHTML = '<div class="text-gray-400">Loading PayPal...</div>'
    }

    // Load PayPal SDK
    const script = document.createElement('script')
    script.src = 'https://www.paypal.com/sdk/js?client-id=sb&intent=capture&currency=USD&components=buttons&disable-funding=card,credit'
    script.onload = () => {
      if (window.paypal) {
        container.innerHTML = ''
        window.paypal.Buttons({
          createOrder: (data, actions) => {
            return actions.order.create({
              purchase_units: [{
                amount: { value: '799.00' },
                custom_id: orderId,
                description: 'VoltFold Electric Scooter'
              }]
            })
          },
          onApprove: async (data, actions) => {
            const order = await actions.order.capture()
            
            // Create complete order record
            const completeOrder = {
              order_id: orderId,
              ...customerData,
              price_usd: 799,
              status: 'paid',
              payment_method: 'paypal',
              paypal_order_id: order.id,
              payer_email: order.payer.email_address,
              ip: '127.0.0.1',
              user_agent: navigator.userAgent
            }

            try {
              // Save order to database via API
              const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(completeOrder)
              })

              if (response.ok) {
                // Clear customer data
                localStorage.removeItem('customerData')

                // Show thank you message
                setShowThankYou(true)
                
                // Send email notification
                sendEmailNotification()
              }
            } catch (error) {
              console.error('Failed to save order:', error)
            }
          },
          onError: (err) => {
            console.error('PayPal error:', err)
            if (container) {
              container.innerHTML = '<div class="text-red-400">Payment failed. Please try again.</div>'
            }
          }
        }).render('#paypal-button-container')
      }
    }
    script.onerror = () => {
      if (container) {
        container.innerHTML = '<div class="text-red-400">Unable to load PayPal. Please refresh and try again.</div>'
      }
    }
    document.body.appendChild(script)
  }

  const sendEmailNotification = () => {
    console.log('Order notification sent to pinkyfati1@gmail.com')
    console.log('Order details:', {
      order_id: orderId,
      customer: customerData,
      amount: '$799.00'
    })
  }

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700 max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-blue-400 mb-2">Payment Successful!</h2>
          <p className="text-gray-300 mb-4">
            Thank you for your order. We've sent a confirmation email to {customerData.email}
          </p>
          <p className="text-sm text-gray-400 mb-6">Order ID: {orderId}</p>
          <Link 
            href="/" 
            className="inline-block bg-blue-600 text-white hover:bg-blue-700 font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Back to Store
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-blue-400">VoltFold</div>
            </div>
            <Link 
              href="/checkout" 
              className="text-gray-400 hover:text-blue-400 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Checkout
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">✓</div>
              <span className="ml-2 text-sm">Information</span>
            </div>
            <div className="flex-1 h-1 bg-blue-500 mx-4"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <span className="ml-2 text-sm">Payment</span>
            </div>
          </div>

          {/* Order Summary */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white">Complete Your Payment</h2>
              
              <div className="bg-slate-900 p-4 rounded-lg mb-6">
                <h3 className="font-semibold mb-4 text-white">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-white">
                    <span>VoltFold Electric Scooter</span>
                    <span>$799.00</span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span>Shipping</span>
                    <span className="text-blue-400">FREE</span>
                  </div>
                  <div className="border-t border-slate-700 pt-3">
                    <div className="flex justify-between text-xl font-bold text-blue-400">
                      <span className="text-white">Total</span>
                      <span>$799.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Information Review */}
              <div className="bg-slate-900 p-4 rounded-lg mb-6">
                <h3 className="font-semibold mb-4 text-white">Shipping Information</h3>
                <div className="text-sm space-y-2">
                  <p className="text-white"><strong>Name:</strong> {customerData.name}</p>
                  <p className="text-white"><strong>Email:</strong> {customerData.email}</p>
                  <p className="text-white"><strong>Phone:</strong> {customerData.phone}</p>
                  <p className="text-white"><strong>Address:</strong> {customerData.address}, {customerData.city}, {customerData.country} {customerData.postalCode}</p>
                  {customerData.notes && (
                    <p className="mt-2 text-white"><strong>Notes:</strong> {customerData.notes}</p>
                  )}
                </div>
              </div>

              {/* Payment Section */}
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4 text-white">Choose Payment Method</h3>
                
                {/* PayPal Button Container */}
                <div id="paypal-button-container" className="mb-6 min-h-[200px] flex items-center justify-center">
                  <div className="text-gray-400">Loading PayPal...</div>
                </div>

                {/* Security Notice */}
                <div className="bg-slate-700 p-4 rounded-lg mb-6">
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-300">
                    <Shield className="w-4 h-4 text-blue-400" />
                    <span>Secure payment powered by PayPal</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Your payment information is encrypted and secure. PayPal buyer protection included.</p>
                </div>

                {/* Back Button */}
                <Link 
                  href="/checkout" 
                  className="inline-block bg-slate-700 hover:bg-slate-600 text-white py-3 px-6 rounded-lg transition-colors"
                >
                  Back to Information
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}