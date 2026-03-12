"use client"

import { useState } from "react"
import Link from "next/link"

export default function Discover() {
  const [activeTab, setActiveTab] = useState('trending')

  const trendingCreators = [
    {
      id: 1,
      name: "Alex Chen",
      username: "alexart",
      category: "Digital Artist",
      followers: "25.4K",
      posts: 234,
      verified: true,
      trending: true
    },
    {
      id: 2,
      name: "Sarah Kim",
      username: "sarahshots",
      category: "Photographer",
      followers: "18.2K",
      posts: 189,
      verified: true,
      trending: true
    },
    {
      id: 3,
      name: "Emma Wilson",
      username: "emmawatercolors",
      category: "Painter",
      followers: "12.8K",
      posts: 156,
      verified: false,
      trending: true
    },
    {
      id: 4,
      name: "Mike Johnson",
      username: "mike3d",
      category: "3D Artist",
      followers: "22.1K",
      posts: 298,
      verified: true,
      trending: true
    }
  ]

  const trendingTags = [
    { tag: "digitalart", posts: "2.4K", growth: "+15%" },
    { tag: "photography", posts: "1.8K", growth: "+12%" },
    { tag: "abstract", posts: "1.2K", growth: "+8%" },
    { tag: "portrait", posts: "950", growth: "+18%" },
    { tag: "landscape", posts: "720", growth: "+5%" },
    { tag: "minimalist", posts: "680", growth: "+22%" },
    { tag: "colorful", posts: "540", growth: "+9%" },
    { tag: "modern", posts: "480", growth: "+14%" }
  ]

  const featuredCollections = [
    {
      id: 1,
      title: "Best of Digital Art 2024",
      description: "Curated collection of the most stunning digital artworks",
      items: 45,
      curator: "MindDo Team",
      image: "🎨"
    },
    {
      id: 2,
      title: "Photography Masterpieces",
      description: "Breathtaking photographs from around the world",
      items: 67,
      curator: "Photo Community",
      image: "📸"
    },
    {
      id: 3,
      title: "Abstract Expressions",
      description: "Bold and creative abstract art pieces",
      items: 32,
      curator: "Abstract Artists",
      image: "🌈"
    }
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Digital Art Workshop",
      host: "Alex Chen",
      date: "Jan 20, 2024",
      time: "2:00 PM EST",
      attendees: 234,
      type: "workshop"
    },
    {
      id: 2,
      title: "Photography Live Session",
      host: "Sarah Kim",
      date: "Jan 22, 2024",
      time: "7:00 PM EST",
      attendees: 189,
      type: "live"
    },
    {
      id: 3,
      title: "3D Design Masterclass",
      host: "Mike Johnson",
      date: "Jan 25, 2024",
      time: "3:00 PM EST",
      attendees: 156,
      type: "masterclass"
    }
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Discover</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Explore trending creators, popular content, and discover your next creative inspiration
        </p>
      </div>

      {/* Discovery Tabs */}
      <div className="flex space-x-1 bg-slate-100 rounded-2xl p-1 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('trending')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'trending'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">🔥</span>
          Trending
        </button>
        <button
          onClick={() => setActiveTab('creators')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'creators'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">👥</span>
          Creators
        </button>
        <button
          onClick={() => setActiveTab('collections')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'collections'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">📚</span>
          Collections
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'events'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">📅</span>
          Events
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        
        {/* Trending Tab */}
        {activeTab === 'trending' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Trending Creators */}
            <div className="creative-widget">
              <h3 className="creative-widget-title">
                <div className="creative-widget-icon bg-gradient-to-r from-orange-500 to-red-500">🔥</div>
                Trending Creators
              </h3>
              
              <div className="space-y-4">
                {trendingCreators.map((creator, index) => (
                  <div key={creator.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="creative-user-avatar w-12 h-12">
                        {creator.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold text-slate-800">{creator.name}</p>
                          {creator.verified && <span className="text-blue-500">✓</span>}
                        </div>
                        <p className="text-sm text-slate-600">{creator.category}</p>
                        <p className="text-xs text-slate-500">{creator.followers} followers • {creator.posts} posts</p>
                      </div>
                    </div>
                    <button className="btn-creative-primary text-sm px-4 py-2">Follow</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Tags */}
            <div className="creative-widget">
              <h3 className="creative-widget-title">
                <div className="creative-widget-icon bg-gradient-to-r from-blue-500 to-indigo-500">🏷️</div>
                Trending Tags
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                {trendingTags.map((item, index) => (
                  <div key={item.tag} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-800">#{item.tag}</span>
                      <span className="text-green-600 text-sm font-medium">{item.growth}</span>
                    </div>
                    <p className="text-sm text-slate-600">{item.posts} posts</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Creators Tab */}
        {activeTab === 'creators' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trendingCreators.map((creator) => (
              <div key={creator.id} className="creative-widget text-center">
                <div className="creative-user-avatar w-20 h-20 text-2xl mx-auto mb-4">
                  {creator.name.charAt(0)}
                </div>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <h3 className="font-bold text-slate-800">{creator.name}</h3>
                  {creator.verified && <span className="text-blue-500">✓</span>}
                </div>
                <p className="text-slate-600 mb-2">{creator.category}</p>
                <p className="text-sm text-slate-500 mb-4">{creator.followers} followers</p>
                <button className="btn-creative-primary w-full">Follow</button>
              </div>
            ))}
          </div>
        )}

        {/* Collections Tab */}
        {activeTab === 'collections' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCollections.map((collection) => (
              <div key={collection.id} className="creative-widget group cursor-pointer">
                <div className="w-full h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <span className="text-6xl text-white opacity-80">{collection.image}</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{collection.title}</h3>
                <p className="text-slate-600 text-sm mb-3">{collection.description}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{collection.items} items</span>
                  <span>by {collection.curator}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="creative-widget">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-xl">
                    {event.type === 'live' ? '🔴' : event.type === 'workshop' ? '🛠️' : '🎓'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{event.title}</h3>
                    <p className="text-sm text-slate-600">by {event.host}</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <span>📅</span>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <span>🕒</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <span>👥</span>
                    <span>{event.attendees} interested</span>
                  </div>
                </div>
                
                <button className="btn-creative-primary w-full">
                  <span className="mr-2">🎟️</span>
                  Join Event
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
