"use client"

import { useState } from "react"
import Link from "next/link"

interface Friend {
  id: string
  name: string
  username: string
  avatar?: string
  category: string
  followers: string
  mutualFriends: number
  isFollowing: boolean
  isOnline: boolean
  lastSeen?: string
}

interface FriendsSystemProps {
  type: 'suggestions' | 'following' | 'followers'
  title: string
}

export default function FriendsSystem({ type, title }: FriendsSystemProps) {
  const [activeTab, setActiveTab] = useState(type)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock data - replace with real API calls
  const friends: Friend[] = [
    {
      id: "1",
      name: "Alex Chen",
      username: "alexart",
      category: "Digital Artist",
      followers: "25.4K",
      mutualFriends: 12,
      isFollowing: false,
      isOnline: true
    },
    {
      id: "2",
      name: "Sarah Kim",
      username: "sarahshots",
      category: "Photographer",
      followers: "18.2K",
      mutualFriends: 8,
      isFollowing: true,
      isOnline: true
    },
    {
      id: "3",
      name: "Emma Wilson",
      username: "emmawatercolors",
      category: "Painter",
      followers: "12.8K",
      mutualFriends: 5,
      isFollowing: false,
      isOnline: false,
      lastSeen: "2 hours ago"
    },
    {
      id: "4",
      name: "Mike Johnson",
      username: "mike3d",
      category: "3D Artist",
      followers: "22.1K",
      mutualFriends: 15,
      isFollowing: true,
      isOnline: false,
      lastSeen: "1 day ago"
    },
    {
      id: "5",
      name: "Lisa Zhang",
      username: "lisadesigns",
      category: "UI/UX Designer",
      followers: "16.7K",
      mutualFriends: 3,
      isFollowing: false,
      isOnline: true
    },
    {
      id: "6",
      name: "David Lee",
      username: "davidphoto",
      category: "Portrait Photographer",
      followers: "14.3K",
      mutualFriends: 7,
      isFollowing: false,
      isOnline: false,
      lastSeen: "3 hours ago"
    }
  ]

  const [friendsList, setFriendsList] = useState(friends)

  const handleFollow = (friendId: string) => {
    setFriendsList(prev => 
      prev.map(friend => 
        friend.id === friendId 
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    )
  }

  const filteredFriends = friendsList.filter(friend => {
    const matchesSearch = friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         friend.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         friend.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeTab === 'following') return friend.isFollowing && matchesSearch
    if (activeTab === 'suggestions') return !friend.isFollowing && matchesSearch
    return matchesSearch
  })

  const getCategoryIcon = (category: string) => {
    if (category.includes('Artist')) return '🎨'
    if (category.includes('Photographer')) return '📸'
    if (category.includes('Designer')) return '🎯'
    if (category.includes('Painter')) return '🖼️'
    return '👤'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">{title}</h1>
        <p className="text-slate-600">Connect with amazing creators and build your creative network</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-slate-400">🔍</span>
        </div>
        <input
          type="text"
          placeholder="Search creators..."
          className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 rounded-2xl p-1 max-w-lg mx-auto">
        <button
          onClick={() => setActiveTab('suggestions')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'suggestions'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">✨</span>
          Suggestions
        </button>
        <button
          onClick={() => setActiveTab('following')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'following'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">👥</span>
          Following
        </button>
        <button
          onClick={() => setActiveTab('followers')}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'followers'
              ? 'bg-white text-purple-600 shadow-md'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          <span className="mr-2">❤️</span>
          Followers
        </button>
      </div>

      {/* Friends Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFriends.map((friend) => (
          <div key={friend.id} className="creative-widget group hover:shadow-lg transition-all duration-300">
            
            {/* Online Status */}
            <div className="relative mb-4">
              <div className="creative-user-avatar w-20 h-20 text-2xl mx-auto">
                {friend.name.charAt(0)}
              </div>
              {friend.isOnline && (
                <div className="absolute bottom-0 right-1/2 transform translate-x-6 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>

            {/* User Info */}
            <div className="text-center mb-4">
              <h3 className="font-bold text-slate-800 mb-1">{friend.name}</h3>
              <p className="text-slate-600 text-sm mb-1">@{friend.username}</p>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-sm">{getCategoryIcon(friend.category)}</span>
                <span className="text-sm text-slate-500">{friend.category}</span>
              </div>
              <p className="text-sm text-slate-500">{friend.followers} followers</p>
              {friend.mutualFriends > 0 && (
                <p className="text-xs text-purple-600 mt-1">
                  {friend.mutualFriends} mutual friends
                </p>
              )}
              {!friend.isOnline && friend.lastSeen && (
                <p className="text-xs text-slate-400 mt-1">Last seen {friend.lastSeen}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleFollow(friend.id)}
                className={`flex-1 py-2 px-4 rounded-xl font-semibold transition-all duration-300 ${
                  friend.isFollowing
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                }`}
              >
                {friend.isFollowing ? 'Following' : 'Follow'}
              </button>
              <Link
                href={`/profile/${friend.username}`}
                className="flex-1 py-2 px-4 rounded-xl font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all duration-300 text-center"
              >
                View Profile
              </Link>
            </div>

            {/* Quick Actions */}
            <div className="flex justify-center space-x-4 mt-4 pt-4 border-t border-slate-100">
              <button className="text-slate-400 hover:text-purple-500 transition-colors">
                💬
              </button>
              <button className="text-slate-400 hover:text-red-500 transition-colors">
                ❤️
              </button>
              <button className="text-slate-400 hover:text-blue-500 transition-colors">
                🔄
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredFriends.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">👥</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">
            {searchQuery ? 'No creators found' : 
             activeTab === 'following' ? 'Not following anyone yet' :
             activeTab === 'followers' ? 'No followers yet' :
             'No suggestions available'}
          </h3>
          <p className="text-slate-600 mb-6">
            {searchQuery ? 'Try a different search term' :
             activeTab === 'following' ? 'Discover and follow amazing creators' :
             'Share your work to gain followers'}
          </p>
          {!searchQuery && (
            <Link href="/discover" className="btn-creative-primary">
              <span className="mr-2">🔍</span>
              Discover Creators
            </Link>
          )}
        </div>
      )}

      {/* Load More */}
      {filteredFriends.length > 0 && (
        <div className="text-center py-8">
          <button className="btn-creative-secondary">
            Load More Creators
          </button>
        </div>
      )}
    </div>
  )
}
