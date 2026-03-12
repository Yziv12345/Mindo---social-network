"use client"

import { useState } from "react"
import Link from "next/link"

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('trending')
  const [priceRange, setPriceRange] = useState('all')

  const categories = [
    { id: 'all', name: 'All Categories', icon: '🎨', count: 1240 },
    { id: 'digital-art', name: 'Digital Art', icon: '💻', count: 340 },
    { id: 'photography', name: 'Photography', icon: '📸', count: 280 },
    { id: 'painting', name: 'Painting', icon: '🖼️', count: 190 },
    { id: 'sculpture', name: 'Sculpture', icon: '🗿', count: 120 },
    { id: 'courses', name: 'Courses', icon: '📚', count: 310 }
  ]

  const marketplaceItems = [
    {
      id: 1,
      title: "Abstract Digital Masterpiece",
      creator: "Alex Chen",
      creatorUsername: "alexart",
      price: 299,
      originalPrice: 399,
      category: "Digital Art",
      rating: 4.9,
      reviews: 45,
      sales: 127,
      tags: ["abstract", "modern", "digital"],
      featured: true
    },
    {
      id: 2,
      title: "Photography Masterclass Bundle",
      creator: "Sarah Kim",
      creatorUsername: "sarahshots",
      price: 149,
      originalPrice: 199,
      category: "Course",
      rating: 4.8,
      reviews: 89,
      sales: 234,
      tags: ["photography", "course", "professional"],
      featured: true
    },
    {
      id: 3,
      title: "Watercolor Landscape Collection",
      creator: "Emma Wilson",
      creatorUsername: "emmawatercolors",
      price: 89,
      category: "Painting",
      rating: 4.7,
      reviews: 23,
      sales: 56,
      tags: ["watercolor", "landscape", "nature"]
    },
    {
      id: 4,
      title: "3D Character Design Course",
      creator: "Mike Johnson",
      creatorUsername: "mike3d",
      price: 199,
      category: "Course",
      rating: 4.9,
      reviews: 67,
      sales: 89,
      tags: ["3d", "character", "design", "course"]
    },
    {
      id: 5,
      title: "Minimalist Logo Pack",
      creator: "Lisa Zhang",
      creatorUsername: "lisadesigns",
      price: 49,
      category: "Digital Art",
      rating: 4.6,
      reviews: 34,
      sales: 156,
      tags: ["logo", "minimalist", "branding"]
    },
    {
      id: 6,
      title: "Portrait Photography Techniques",
      creator: "David Lee",
      creatorUsername: "davidphoto",
      price: 79,
      category: "Course",
      rating: 4.8,
      reviews: 45,
      sales: 78,
      tags: ["portrait", "photography", "lighting"]
    }
  ]

  const filteredItems = marketplaceItems.filter(item => 
    activeCategory === 'all' || 
    item.category.toLowerCase().replace(' ', '-') === activeCategory ||
    (activeCategory === 'courses' && item.category === 'Course')
  )

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'digital art': return '💻'
      case 'photography': return '📸'
      case 'painting': return '🖼️'
      case 'sculpture': return '🗿'
      case 'course': return '📚'
      default: return '🎨'
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Creative Marketplace</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Discover and purchase amazing artwork, courses, and creative content from talented artists worldwide
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
              <span className="text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Sort & Filter Controls */}
        <div className="flex items-center space-x-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="trending">🔥 Trending</option>
            <option value="newest">🆕 Newest</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💎 Price: High to Low</option>
            <option value="rating">⭐ Highest Rated</option>
          </select>
          
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="all">All Prices</option>
            <option value="free">Free</option>
            <option value="0-50">$0 - $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100-200">$100 - $200</option>
            <option value="200+">$200+</option>
          </select>
        </div>
      </div>

      {/* Featured Items */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          <span className="mr-3">⭐</span>
          Featured Items
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {marketplaceItems.filter(item => item.featured).map((item) => (
            <div key={item.id} className="marketplace-item-card group">
              
              {/* Featured Badge */}
              <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                ⭐ Featured
              </div>

              {/* Discount Badge */}
              {item.originalPrice && (
                <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                </div>
              )}

              {/* Item Image */}
              <div className="marketplace-item-image bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center">
                <span className="text-6xl text-white opacity-80">{getCategoryIcon(item.category)}</span>
                
                {/* Overlay */}
                <div className="marketplace-item-overlay">
                  <div className="flex items-center space-x-4">
                    <button className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl font-semibold hover:bg-white/30 transition-all">
                      👁️ Preview
                    </button>
                    <button className="bg-purple-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-purple-600 transition-all">
                      🛒 Buy Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Item Content */}
              <div className="marketplace-item-content">
                <div className="marketplace-item-title">{item.title}</div>
                <div className="flex items-center space-x-2 mb-3">
                  <div className="creative-user-avatar w-6 h-6 text-xs">
                    {item.creator.charAt(0)}
                  </div>
                  <span className="text-sm text-slate-600">by {item.creator}</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm font-medium">{item.rating}</span>
                    <span className="text-sm text-slate-500">({item.reviews})</span>
                  </div>
                </div>
                
                <div className="marketplace-item-description">
                  High-quality {item.category.toLowerCase()} perfect for your creative projects and inspiration.
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="marketplace-item-footer">
                  <div className="flex items-center space-x-2">
                    <span className="marketplace-item-price">${item.price}</span>
                    {item.originalPrice && (
                      <span className="text-slate-400 line-through text-sm">${item.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span>🛒 {item.sales} sales</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Items Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            {activeCategory === 'all' ? 'All Items' : categories.find(c => c.id === activeCategory)?.name}
          </h2>
          <p className="text-slate-600">{filteredItems.length} items found</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="marketplace-item-card group">
              
              {/* Item Image */}
              <div className="marketplace-item-image bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 flex items-center justify-center">
                <span className="text-4xl text-slate-600">{getCategoryIcon(item.category)}</span>
                
                {/* Quick Actions Overlay */}
                <div className="marketplace-item-overlay">
                  <div className="flex items-center space-x-2">
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-all">
                      👁️
                    </button>
                    <button className="bg-purple-500 text-white p-2 rounded-lg hover:bg-purple-600 transition-all">
                      🛒
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-all">
                      ❤️
                    </button>
                  </div>
                </div>
              </div>

              {/* Item Details */}
              <div className="marketplace-item-content">
                <div className="marketplace-item-title">{item.title}</div>
                
                <div className="flex items-center space-x-2 mb-2">
                  <div className="creative-user-avatar w-5 h-5 text-xs">
                    {item.creator.charAt(0)}
                  </div>
                  <span className="text-sm text-slate-600">{item.creator}</span>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500 text-sm">⭐</span>
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                  <span className="text-sm text-slate-500">({item.reviews} reviews)</span>
                  <span className="text-sm text-slate-500">• {item.sales} sales</span>
                </div>

                <div className="marketplace-item-footer">
                  <div className="flex items-center space-x-2">
                    <span className="marketplace-item-price">${item.price}</span>
                    {item.originalPrice && (
                      <span className="text-slate-400 line-through text-sm">${item.originalPrice}</span>
                    )}
                  </div>
                  <span className="marketplace-item-category">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center py-8">
        <button className="btn-creative-secondary">
          Load More Items
        </button>
      </div>
    </div>
  )
}
