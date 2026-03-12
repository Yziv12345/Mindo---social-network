"use client"

import { ReactNode, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "../contexts/AuthContext"
import Navigation from "./Navigation"

// Import creative marketplace styles
import "../styles/creative-marketplace.css"

interface LayoutProps {
  children: ReactNode
}

const creativeNavItems = [
  { name: "Feed", href: "/", icon: "🏠", category: "main" },
  { name: "Discover", href: "/discover", icon: "🔍", category: "main" },
  { name: "Marketplace", href: "/marketplace", icon: "🛍️", category: "main" },
  { name: "Courses", href: "/courses", icon: "📚", category: "main" },
  { name: "Live", href: "/live", icon: "📺", category: "main" },
]

const creatorTools = [
  { name: "Create Post", href: "/create", icon: "✨" },
  { name: "Upload Art", href: "/upload", icon: "🎨" },
  { name: "New Course", href: "/course/create", icon: "🎓" },
  { name: "Go Live", href: "/live/create", icon: "📹" },
]

const creatorAnalytics = [
  { name: "Dashboard", href: "/creator/dashboard", icon: "📊" },
  { name: "Sales", href: "/creator/sales", icon: "💰" },
  { name: "Analytics", href: "/creator/analytics", icon: "📈" },
  { name: "Followers", href: "/creator/followers", icon: "👥" },
]

export default function Layout({ children }: LayoutProps) {
  const { user } = useAuth()
  const pathname = usePathname()
  const [searchQuery, setSearchQuery] = useState("")

  // Mock creator stats - replace with real data
  const creatorStats = {
    earnings: "$2,450",
    followers: "1.2K",
    views: "45.8K",
    sales: "127"
  }

  return (
    <div className="creative-marketplace-container">
      
      {/* Creative Header */}
      <header className="creative-header">
        
        {/* Logo */}
        <div className="creative-logo">
          <div className="creative-logo-icon">
            <span>M</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">MindDo</h1>
            <p className="text-xs text-slate-500">Creative Suite</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="creative-search">
          <div className="creative-search-icon">🔍</div>
          <input
            type="text"
            placeholder="Search art, courses, creators..."
            className="creative-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Navigation Tabs */}
        <nav className="creative-nav-tabs">
          {creativeNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`creative-nav-tab ${pathname === item.href ? 'active' : ''}`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* User Actions */}
        <div className="creative-user-actions">
          <button className="creative-action-btn notification">
            🔔
          </button>
          <button className="creative-action-btn">
            💬
          </button>
          <button className="creative-action-btn">
            ❤️
          </button>
          {user && (
            <div className="creative-user-avatar">
              {user.name?.charAt(0) || user.username?.charAt(0) || "U"}
            </div>
          )}
        </div>
      </header>

      {/* Left Sidebar - Creator Tools */}
      <aside className="creative-sidebar">
        
        {/* Creator Stats Card */}
        {user && (
          <div className="creator-stats-card">
            <h3 className="creator-stats-title">Your Creator Stats</h3>
            <div className="creator-stats-grid">
              <div className="creator-stat">
                <div className="creator-stat-value">{creatorStats.earnings}</div>
                <div className="creator-stat-label">Earnings</div>
              </div>
              <div className="creator-stat">
                <div className="creator-stat-value">{creatorStats.followers}</div>
                <div className="creator-stat-label">Followers</div>
              </div>
              <div className="creator-stat">
                <div className="creator-stat-value">{creatorStats.views}</div>
                <div className="creator-stat-label">Views</div>
              </div>
              <div className="creator-stat">
                <div className="creator-stat-value">{creatorStats.sales}</div>
                <div className="creator-stat-label">Sales</div>
              </div>
            </div>
          </div>
        )}

        {/* Creator Tools */}
        <div className="creative-sidebar-section">
          <h3 className="creative-sidebar-title">Create</h3>
          {creatorTools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className={`creative-sidebar-item ${pathname === tool.href ? 'active' : ''}`}
            >
              <span className="creative-sidebar-icon">{tool.icon}</span>
              {tool.name}
            </Link>
          ))}
        </div>

        {/* Creator Analytics */}
        <div className="creative-sidebar-section">
          <h3 className="creative-sidebar-title">Analytics</h3>
          {creatorAnalytics.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`creative-sidebar-item ${pathname === item.href ? 'active' : ''}`}
            >
              <span className="creative-sidebar-icon">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="creative-sidebar-section">
          <h3 className="creative-sidebar-title">Quick Actions</h3>
          <Link href="/settings" className="creative-sidebar-item">
            <span className="creative-sidebar-icon">⚙️</span>
            Settings
          </Link>
          <Link href="/help" className="creative-sidebar-item">
            <span className="creative-sidebar-icon">❓</span>
            Help Center
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="creative-main">
        {children}
      </main>

      {/* Right Sidebar - Trending & Community */}
      <aside className="creative-rightbar">
        
        {/* Trending Creators */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon">🔥</div>
            Trending Creators
          </h3>
          <div className="space-y-3">
            <TrendingCreator 
              rank={1}
              name="Alex Chen"
              category="Digital Art"
              followers="25.4K"
            />
            <TrendingCreator 
              rank={2}
              name="Sarah Kim"
              category="Photography"
              followers="18.2K"
            />
            <TrendingCreator 
              rank={3}
              name="Mike Johnson"
              category="3D Design"
              followers="12.8K"
            />
          </div>
        </div>

        {/* Popular Categories */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon">🎨</div>
            Popular Categories
          </h3>
          <div className="space-y-2">
            <CategoryItem name="Digital Art" count="2.4K" />
            <CategoryItem name="Photography" count="1.8K" />
            <CategoryItem name="3D Design" count="1.2K" />
            <CategoryItem name="Illustration" count="950" />
            <CategoryItem name="UI/UX Design" count="720" />
          </div>
        </div>

        {/* Recent Sales */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon">💰</div>
            Recent Sales
          </h3>
          <div className="space-y-3">
            <SaleItem 
              item="Abstract Painting #1"
              price="$45"
              buyer="@artlover23"
              time="2m ago"
            />
            <SaleItem 
              item="Photography Course"
              price="$89"
              buyer="@photographer"
              time="5m ago"
            />
            <SaleItem 
              item="Logo Design Pack"
              price="$25"
              buyer="@startup_guy"
              time="12m ago"
            />
          </div>
        </div>

        {/* Suggested Friends */}
        <div className="creative-widget">
          <h3 className="creative-widget-title">
            <div className="creative-widget-icon">👥</div>
            Suggested Friends
          </h3>
          <div className="space-y-3">
            <SuggestedFriend 
              name="Emma Wilson"
              mutualFriends="5 mutual friends"
              category="Painter"
            />
            <SuggestedFriend 
              name="David Lee"
              mutualFriends="3 mutual friends"
              category="Sculptor"
            />
            <SuggestedFriend 
              name="Lisa Zhang"
              mutualFriends="7 mutual friends"
              category="Designer"
            />
          </div>
        </div>
      </aside>
    </div>
  )
}

// Helper Components
interface TrendingCreatorProps {
  rank: number
  name: string
  category: string
  followers: string
}

function TrendingCreator({ rank, name, category, followers }: TrendingCreatorProps) {
  return (
    <div className="trending-item">
      <div className="trending-rank">{rank}</div>
      <div className="trending-content flex-1">
        <h4>{name}</h4>
        <p>{category} • {followers} followers</p>
      </div>
      <button className="btn-creative-secondary text-sm px-3 py-1">Follow</button>
    </div>
  )
}

interface CategoryItemProps {
  name: string
  count: string
}

function CategoryItem({ name, count }: CategoryItemProps) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
      <span className="font-medium text-slate-700">{name}</span>
      <span className="text-sm text-slate-500">{count} items</span>
    </div>
  )
}

interface SaleItemProps {
  item: string
  price: string
  buyer: string
  time: string
}

function SaleItem({ item, price, buyer, time }: SaleItemProps) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-green-50 border border-green-100">
      <div className="flex-1">
        <h4 className="font-medium text-slate-800 text-sm">{item}</h4>
        <p className="text-xs text-slate-500">{buyer} • {time}</p>
      </div>
      <div className="text-green-600 font-bold text-sm">{price}</div>
    </div>
  )
}

interface SuggestedFriendProps {
  name: string
  mutualFriends: string
  category: string
}

function SuggestedFriend({ name, mutualFriends, category }: SuggestedFriendProps) {
  return (
    <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
      <div className="creative-user-avatar w-10 h-10 text-sm">
        {name.charAt(0)}
      </div>
      <div className="flex-1">
        <h4 className="font-medium text-slate-800 text-sm">{name}</h4>
        <p className="text-xs text-slate-500">{mutualFriends}</p>
        <p className="text-xs text-purple-600">{category}</p>
      </div>
      <button className="btn-creative-primary text-xs px-3 py-1">Add</button>
    </div>
  )
}