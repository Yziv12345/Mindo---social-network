"use client"

import { useState } from "react"
import Link from "next/link"

export default function CreatorSales() {
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('30d')

  // Mock sales data
  const salesData = {
    totalRevenue: 12450.75,
    monthlyRevenue: 3890.25,
    totalSales: 234,
    monthlySales: 67,
    avgOrderValue: 89.50,
    conversionRate: 3.2,
    pendingPayouts: 1250.00,
    availableBalance: 2890.50
  }

  const recentSales = [
    {
      id: 1,
      item: "Abstract Digital Art Collection",
      type: "artwork",
      price: 299,
      buyer: "artcollector_99",
      buyerName: "John Smith",
      date: "2024-01-15T10:30:00Z",
      status: "completed",
      commission: 29.90,
      netEarnings: 269.10
    },
    {
      id: 2,
      item: "Photography Masterclass Bundle",
      type: "course",
      price: 149,
      buyer: "photo_enthusiast",
      buyerName: "Emily Johnson",
      date: "2024-01-14T15:45:00Z",
      status: "completed",
      commission: 14.90,
      netEarnings: 134.10
    },
    {
      id: 3,
      item: "Watercolor Landscape Tutorial",
      type: "course",
      price: 79,
      buyer: "art_student_2024",
      buyerName: "Michael Brown",
      date: "2024-01-13T09:20:00Z",
      status: "pending",
      commission: 7.90,
      netEarnings: 71.10
    },
    {
      id: 4,
      item: "Minimalist Logo Design",
      type: "artwork",
      price: 45,
      buyer: "startup_founder",
      buyerName: "Sarah Davis",
      date: "2024-01-12T14:15:00Z",
      status: "completed",
      commission: 4.50,
      netEarnings: 40.50
    }
  ]

  const topProducts = [
    {
      id: 1,
      title: "Digital Art Fundamentals Course",
      type: "course",
      totalSales: 89,
      totalRevenue: 8010,
      avgRating: 4.9,
      reviews: 67
    },
    {
      id: 2,
      title: "Abstract Art Collection Vol.1",
      type: "artwork",
      totalSales: 45,
      totalRevenue: 6750,
      avgRating: 4.8,
      reviews: 34
    },
    {
      id: 3,
      title: "Photography Lighting Masterclass",
      type: "course",
      totalSales: 67,
      totalRevenue: 5963,
      avgRating: 4.7,
      reviews: 45
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'cancelled': return 'text-red-600 bg-red-100'
      case 'refunded': return 'text-orange-600 bg-orange-100'
      default: return 'text-slate-600 bg-slate-100'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'artwork': return '🎨'
      case 'course': return '📚'
      case 'live': return '🔴'
      default: return '📝'
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Sales & Earnings</h1>
          <p className="text-slate-600 mt-2">Track your creative business performance and revenue</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="btn-creative-primary">
            <span className="mr-2">📊</span>
            Export Report
          </button>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-green-500 to-emerald-500">
              💰
            </div>
            <span className="text-sm text-green-600 font-medium">+15.2%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">${salesData.totalRevenue.toLocaleString()}</h3>
          <p className="text-slate-600 text-sm">Total Revenue</p>
          <p className="text-xs text-slate-500 mt-1">${salesData.monthlyRevenue.toLocaleString()} this month</p>
        </div>

        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">
              🛒
            </div>
            <span className="text-sm text-blue-600 font-medium">+8.7%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">{salesData.totalSales}</h3>
          <p className="text-slate-600 text-sm">Total Sales</p>
          <p className="text-xs text-slate-500 mt-1">{salesData.monthlySales} this month</p>
        </div>

        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-purple-500 to-pink-500">
              📈
            </div>
            <span className="text-sm text-purple-600 font-medium">+12.1%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">${salesData.avgOrderValue}</h3>
          <p className="text-slate-600 text-sm">Avg Order Value</p>
          <p className="text-xs text-slate-500 mt-1">{salesData.conversionRate}% conversion rate</p>
        </div>

        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-orange-500 to-red-500">
              💳
            </div>
            <span className="text-sm text-orange-600 font-medium">Available</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">${salesData.availableBalance.toLocaleString()}</h3>
          <p className="text-slate-600 text-sm">Available Balance</p>
          <button className="text-xs text-purple-600 hover:text-purple-700 font-medium mt-1">
            Request Payout →
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 rounded-2xl p-1 max-w-2xl">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'overview'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          📊 Overview
        </button>
        <button
          onClick={() => setActiveTab('sales')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'sales'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          🛒 Sales
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'products'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          📦 Products
        </button>
        <button
          onClick={() => setActiveTab('payouts')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'payouts'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          💳 Payouts
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Revenue Chart */}
            <div className="creative-widget">
              <h3 className="creative-widget-title">
                <div className="creative-widget-icon bg-gradient-to-r from-green-500 to-emerald-500">📈</div>
                Revenue Trend
              </h3>
              <div className="h-64 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-4">📊</div>
                  <p className="text-slate-600 font-medium">Revenue Chart</p>
                  <p className="text-sm text-slate-500">Interactive analytics coming soon</p>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="creative-widget">
              <h3 className="creative-widget-title">
                <div className="creative-widget-icon bg-gradient-to-r from-purple-500 to-pink-500">🏆</div>
                Top Performing Products
              </h3>
              
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{product.title}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-600">
                          <span>{getTypeIcon(product.type)} {product.type}</span>
                          <span>⭐ {product.avgRating} ({product.reviews})</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">${product.totalRevenue.toLocaleString()}</p>
                      <p className="text-sm text-slate-600">{product.totalSales} sales</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sales Tab */}
        {activeTab === 'sales' && (
          <div className="creative-widget">
            <div className="flex items-center justify-between mb-6">
              <h3 className="creative-widget-title">
                <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">🛒</div>
                Recent Sales
              </h3>
              <div className="flex items-center space-x-2">
                <button className="btn-creative-secondary text-sm">Export CSV</button>
                <button className="btn-creative-primary text-sm">View Analytics</button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Item</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Buyer</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Date</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Price</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Commission</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Net</th>
                    <th className="text-left py-4 px-2 font-semibold text-slate-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSales.map((sale) => (
                    <tr key={sale.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{getTypeIcon(sale.type)}</span>
                          <div>
                            <p className="font-medium text-slate-800">{sale.item}</p>
                            <p className="text-sm text-slate-500 capitalize">{sale.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <div>
                          <p className="font-medium text-slate-800">{sale.buyerName}</p>
                          <p className="text-sm text-slate-500">@{sale.buyer}</p>
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <p className="text-slate-700">{new Date(sale.date).toLocaleDateString()}</p>
                        <p className="text-sm text-slate-500">{new Date(sale.date).toLocaleTimeString()}</p>
                      </td>
                      <td className="py-4 px-2">
                        <p className="font-bold text-slate-800">${sale.price}</p>
                      </td>
                      <td className="py-4 px-2">
                        <p className="text-slate-600">-${sale.commission}</p>
                      </td>
                      <td className="py-4 px-2">
                        <p className="font-bold text-green-600">${sale.netEarnings}</p>
                      </td>
                      <td className="py-4 px-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(sale.status)}`}>
                          {sale.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Your Products</h3>
              <Link href="/create" className="btn-creative-primary">
                <span className="mr-2">✨</span>
                Add New Product
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topProducts.map((product) => (
                <div key={product.id} className="creative-widget group">
                  <div className="w-full h-32 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-4xl text-white opacity-80">{getTypeIcon(product.type)}</span>
                  </div>
                  
                  <h4 className="font-bold text-slate-800 mb-2">{product.title}</h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Sales:</span>
                      <span className="font-medium">{product.totalSales}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Revenue:</span>
                      <span className="font-medium text-green-600">${product.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Rating:</span>
                      <span className="font-medium">⭐ {product.avgRating} ({product.reviews})</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="btn-creative-secondary flex-1 text-sm">Edit</button>
                    <button className="btn-creative-primary flex-1 text-sm">View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payouts Tab */}
        {activeTab === 'payouts' && (
          <div className="space-y-6">
            
            {/* Payout Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="creative-widget text-center">
                <div className="text-3xl mb-2">💰</div>
                <h3 className="text-2xl font-bold text-green-600">${salesData.availableBalance.toLocaleString()}</h3>
                <p className="text-slate-600 text-sm">Available Balance</p>
                <button className="btn-creative-primary w-full mt-4">Request Payout</button>
              </div>
              
              <div className="creative-widget text-center">
                <div className="text-3xl mb-2">⏳</div>
                <h3 className="text-2xl font-bold text-yellow-600">${salesData.pendingPayouts.toLocaleString()}</h3>
                <p className="text-slate-600 text-sm">Pending Payouts</p>
                <p className="text-xs text-slate-500 mt-2">Processing in 2-3 days</p>
              </div>
              
              <div className="creative-widget text-center">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="text-2xl font-bold text-purple-600">10%</h3>
                <p className="text-slate-600 text-sm">Platform Fee</p>
                <p className="text-xs text-slate-500 mt-2">Industry standard rate</p>
              </div>
            </div>

            {/* Payout Methods */}
            <div className="creative-widget">
              <h3 className="creative-widget-title mb-6">
                <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">🏦</div>
                Payout Methods
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-2 border-purple-200 bg-purple-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🏦</span>
                    <div>
                      <p className="font-semibold text-slate-800">Bank Transfer</p>
                      <p className="text-sm text-slate-600">****1234 - Primary Account</p>
                    </div>
                  </div>
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Default
                  </span>
                </div>
                
                <button className="w-full p-4 border-2 border-dashed border-slate-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 text-slate-600">
                  <span className="text-2xl mb-2 block">➕</span>
                  Add New Payout Method
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
