"use client"

import { useState } from "react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  item: {
    id: string
    title: string
    creator: string
    price: number
    type: 'artwork' | 'course'
    image?: string
  }
  onPaymentSuccess?: () => void
}

export default function PaymentModal({ isOpen, onClose, item, onPaymentSuccess }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  })
  const [billingAddress, setBillingAddress] = useState({
    country: '',
    state: '',
    city: '',
    zip: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState(1) // 1: Payment Method, 2: Details, 3: Confirmation

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', popular: true },
    { id: 'paypal', name: 'PayPal', icon: '🅿️', popular: true },
    { id: 'apple', name: 'Apple Pay', icon: '🍎', popular: false },
    { id: 'google', name: 'Google Pay', icon: '🔵', popular: false },
    { id: 'crypto', name: 'Cryptocurrency', icon: '₿', popular: false }
  ]

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setStep(3)
      setTimeout(() => {
        onPaymentSuccess?.()
        onClose()
      }, 2000)
    }, 3000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Complete Purchase</h2>
            <p className="text-slate-600">Secure payment powered by MindDo</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-slate-100">
          <div className="flex items-center justify-center space-x-8">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-purple-600' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-purple-500 text-white' : 'bg-slate-200'}`}>
                1
              </div>
              <span className="font-medium">Payment</span>
            </div>
            <div className={`w-16 h-1 rounded ${step >= 2 ? 'bg-purple-500' : 'bg-slate-200'}`}></div>
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-purple-600' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-purple-500 text-white' : 'bg-slate-200'}`}>
                2
              </div>
              <span className="font-medium">Details</span>
            </div>
            <div className={`w-16 h-1 rounded ${step >= 3 ? 'bg-purple-500' : 'bg-slate-200'}`}></div>
            <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-purple-600' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-purple-500 text-white' : 'bg-slate-200'}`}>
                3
              </div>
              <span className="font-medium">Complete</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          
          {/* Item Summary */}
          <div className="bg-slate-50 rounded-2xl p-4 mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white text-2xl">
                {item.type === 'course' ? '📚' : '🎨'}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{item.title}</h3>
                <p className="text-slate-600">by {item.creator}</p>
                <p className="text-sm text-slate-500 capitalize">{item.type}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-600">${item.price}</p>
              </div>
            </div>
          </div>

          {/* Step 1: Payment Method */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Choose Payment Method</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 border-2 rounded-xl transition-all duration-300 text-left ${
                      paymentMethod === method.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{method.icon}</span>
                        <span className="font-medium">{method.name}</span>
                      </div>
                      {method.popular && (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          Popular
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(2)}
                className="btn-creative-primary w-full"
              >
                Continue to Details
              </button>
            </div>
          )}

          {/* Step 2: Payment Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Payment Details</h3>
              
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300"
                      value={cardData.number}
                      onChange={(e) => setCardData({...cardData, number: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        CVC
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300"
                        value={cardData.cvc}
                        onChange={(e) => setCardData({...cardData, cvc: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300"
                      value={cardData.name}
                      onChange={(e) => setCardData({...cardData, name: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🅿️</div>
                  <p className="text-slate-600 mb-6">You'll be redirected to PayPal to complete your payment</p>
                </div>
              )}

              {paymentMethod === 'crypto' && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">₿</div>
                  <p className="text-slate-600 mb-6">Pay with Bitcoin, Ethereum, or other cryptocurrencies</p>
                  <div className="bg-slate-100 rounded-xl p-4">
                    <p className="font-mono text-sm text-slate-700">Wallet address will be provided</p>
                  </div>
                </div>
              )}

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep(1)}
                  className="btn-creative-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="btn-creative-primary flex-1"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    `Pay $${item.price}`
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Payment Successful!</h3>
              <p className="text-slate-600 mb-6">
                You now have access to "{item.title}" by {item.creator}
              </p>
              <div className="flex space-x-4 justify-center">
                <button className="btn-creative-secondary">
                  View Receipt
                </button>
                <button className="btn-creative-primary">
                  {item.type === 'course' ? 'Start Learning' : 'Download Art'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
