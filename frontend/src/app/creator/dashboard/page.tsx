"use client"

import { useState } from "react"
import Link from "next/link"

export default function CreatorDashboard() {
  const [timeRange, setTimeRange] = useState('7d')

  // Mock data - replace with real API calls
  const stats = {
    totalEarnings: 2450.75,
    monthlyEarnings: 890.25,
    totalSales: 127,
    monthlySales: 23,
    totalViews: 45800,
    monthlyViews: 12400,
    followers: 1240,
    monthlyFollowers: 89
  }

  const recentSales = [
    {
      id: 1,
      item: "Abstract Digital Art #1",
      type: "artwork",
      price: 150,
      buyer: "artlover23",
      date: "2024-01-15",
      status: "completed"
    },
    {
      id: 2,
      item: "Photography Masterclass",
      type: "course",
      price: 89,
      buyer: "photographer_pro",
      date: "2024-01-14",
      status: "completed"
    },
    {
      id: 3,
      item: "Watercolor Techniques",
      type: "course",
      price: 65,
      buyer: "art_student",
      date: "2024-01-13",
      status: "pending"
    }
  ]

  const topPerformers = [
    {
      id: 1,
      title: "Digital Art Fundamentals",
      type: "course",
      sales: 45,
      revenue: 2025,
      views: 1250
    },
    {
      id: 2,
      title: "Abstract Painting Series",
      type: "artwork",
      sales: 12,
      revenue: 1800,
      views: 890
    },
    {
      id: 3,
      title: "Photography Tips & Tricks",
      type: "course",
      sales: 28,
      revenue: 1400,
      views: 2100
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'artwork': return '🎨'
      case 'course': return '📚'
      case 'live': return '🔴'
      default: return '📝'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'cancelled': return 'text-red-600 bg-red-100'
      default: return 'text-slate-600 bg-slate-100'
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Creator Dashboard</h1>
          <p className="text-slate-600 mt-2">Track your creative business performance</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Time Range Selector */}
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
          
          <Link href="/create" className="btn-creative-primary">
            <span className="mr-2">✨</span>
            Create New
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Earnings */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-green-500 to-emerald-500">
              💰
            </div>
            <span className="text-sm text-green-600 font-medium">+12.5%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">${stats.totalEarnings.toLocaleString()}</h3>
          <p className="text-slate-600 text-sm">Total Earnings</p>
          <p className="text-xs text-slate-500 mt-1">${stats.monthlyEarnings} this month</p>
        </div>

        {/* Total Sales */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">
              🛒
            </div>
            <span className="text-sm text-blue-600 font-medium">+8.2%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">{stats.totalSales}</h3>
          <p className="text-slate-600 text-sm">Total Sales</p>
          <p className="text-xs text-slate-500 mt-1">{stats.monthlySales} this month</p>
        </div>

        {/* Total Views */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-purple-500 to-pink-500">
              👁️
            </div>
            <span className="text-sm text-purple-600 font-medium">+15.7%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">{stats.totalViews.toLocaleString()}</h3>
          <p className="text-slate-600 text-sm">Total Views</p>
          <p className="text-xs text-slate-500 mt-1">{stats.monthlyViews.toLocaleString()} this month</p>
        </div>

        {/* Followers */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-4">
            <div className="creative-widget-icon bg-gradient-to-r from-orange-500 to-red-500">
              👥
            </div>
            <span className="text-sm text-orange-600 font-medium">+7.8%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">{stats.followers.toLocaleString()}</h3>
          <p className="text-slate-600 text-sm">Followers</p>
          <p className="text-xs text-slate-500 mt-1">+{stats.monthlyFollowers} this month</p>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Earnings Chart */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon bg-gradient-to-r from-green-500 to-emerald-500">📈</div>
            Earnings Overview
          </h3>
          
          {/* Mock Chart */}
          <div className="h-64 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <p className="text-slate-600 font-medium">Earnings Chart</p>
              <p className="text-sm text-slate-500">Interactive chart coming soon</p>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon bg-gradient-to-r from-purple-500 to-pink-500">⚡</div>
            Performance Metrics
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-semibold text-slate-800">Conversion Rate</p>
                <p className="text-sm text-slate-600">Views to sales</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-600">2.8%</p>
                <p className="text-sm text-green-600">+0.3%</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-semibold text-slate-800">Avg. Order Value</p>
                <p className="text-sm text-slate-600">Per transaction</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-600">$89</p>
                <p className="text-sm text-green-600">+$12</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-semibold text-slate-800">Engagement Rate</p>
                <p className="text-sm text-slate-600">Likes & comments</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-600">4.2%</p>
                <p className="text-sm text-green-600">+0.8%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Sales & Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Sales */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-6">
            <h3 className="creative-widget-title">
              <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">💳</div>
              Recent Sales
            </h3>
            <Link href="/creator/sales" className="text-purple-600 hover:text-purple-700 font-medium text-sm">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getTypeIcon(sale.type)}</div>
                  <div>
                    <p className="font-semibold text-slate-800">{sale.item}</p>
                    <p className="text-sm text-slate-600">@{sale.buyer} • {sale.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">${sale.price}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(sale.status)}`}>
                    {sale.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="creative-widget">
          <div className="flex items-center justify-between mb-6">
            <h3 className="creative-widget-title">
              <div className="creative-widget-icon bg-gradient-to-r from-orange-500 to-red-500">🏆</div>
              Top Performers
            </h3>
            <Link href="/creator/analytics" className="text-purple-600 hover:text-purple-700 font-medium text-sm">
              View Analytics
            </Link>
          </div>
          
          <div className="space-y-4">
            {topPerformers.map((item, index) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{item.title}</p>
                    <p className="text-sm text-slate-600">{item.sales} sales • {item.views} views</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">${item.revenue}</p>
                  <div className="text-2xl">{getTypeIcon(item.type)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="creative-widget">
        <h3 className="creative-widget-title mb-6">
          <div className="creative-widget-icon bg-gradient-to-r from-purple-500 to-pink-500">⚡</div>
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/upload" className="flex flex-col items-center p-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300">
            <div className="text-3xl mb-3">🎨</div>
            <p className="font-semibold text-slate-800">Upload Art</p>
            <p className="text-sm text-slate-600 text-center">Share new artwork</p>
          </Link>
          
          <Link href="/course/create" className="flex flex-col items-center p-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300">
            <div className="text-3xl mb-3">📚</div>
            <p className="font-semibold text-slate-800">Create Course</p>
            <p className="text-sm text-slate-600 text-center">Teach your skills</p>
          </Link>
          
          <Link href="/live/create" className="flex flex-col items-center p-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300">
            <div className="text-3xl mb-3">🔴</div>
            <p className="font-semibold text-slate-800">Go Live</p>
            <p className="text-sm text-slate-600 text-center">Stream to audience</p>
          </Link>
          
          <Link href="/creator/analytics" className="flex flex-col items-center p-6 border-2 border-dashed border-slate-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300">
            <div className="text-3xl mb-3">📊</div>
            <p className="font-semibold text-slate-800">View Analytics</p>
            <p className="text-sm text-slate-600 text-center">Deep dive insights</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
