"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "../contexts/AuthContext"
import { useRouter } from "next/navigation"

export default function Navigation() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/auth/signin")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  // Mock notifications
  const notifications = [
    {
      id: 1,
      type: "sale",
      message: "Your artwork 'Abstract Dreams' sold for $150!",
      time: "2 minutes ago",
      icon: "💰",
      unread: true
    },
    {
      id: 2,
      type: "follow",
      message: "Alex Chen started following you",
      time: "5 minutes ago",
      icon: "👤",
      unread: true
    },
    {
      id: 3,
      type: "like",
      message: "Sarah Kim liked your course 'Digital Art Basics'",
      time: "10 minutes ago",
      icon: "❤️",
      unread: false
    }
  ]

  return (
    <div className="flex items-center justify-between w-full">
      
      {/* Mobile Menu Button */}
      <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-4 ml-auto">
        
        {/* Quick Create Button */}
        {user && (
          <div className="relative">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-2">
              <span>✨</span>
              <span className="hidden sm:inline">Create</span>
            </button>
          </div>
        )}

        {/* Notifications */}
        {user && (
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="creative-action-btn notification relative"
            >
              🔔
              {notifications.some(n => n.unread) && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50">
                <div className="p-4 border-b border-slate-100">
                  <h3 className="font-semibold text-slate-800">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0 ${
                        notification.unread ? 'bg-purple-50' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">{notification.icon}</div>
                        <div className="flex-1">
                          <p className="text-sm text-slate-800">{notification.message}</p>
                          <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                        </div>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-slate-100">
                  <button className="text-purple-600 hover:text-purple-700 font-medium text-sm w-full text-center">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Messages */}
        {user && (
          <Link href="/messages" className="creative-action-btn">
            💬
          </Link>
        )}

        {/* User Menu */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="creative-user-avatar w-8 h-8 text-sm">
                {user.name?.charAt(0) || user.username?.charAt(0) || "U"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="font-medium text-slate-800 text-sm">{user.name}</p>
                <p className="text-xs text-slate-500">@{user.username}</p>
              </div>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 z-50">
                <div className="p-4 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="creative-user-avatar w-12 h-12">
                      {user.name?.charAt(0) || user.username?.charAt(0) || "U"}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{user.name}</p>
                      <p className="text-sm text-slate-500">@{user.username}</p>
                    </div>
                  </div>
                </div>
                
                <div className="py-2">
                  <Link
                    href="/profile"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-lg">👤</span>
                    <span className="font-medium text-slate-700">Your Profile</span>
                  </Link>
                  <Link
                    href="/creator/dashboard"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-lg">📊</span>
                    <span className="font-medium text-slate-700">Creator Dashboard</span>
                  </Link>
                  <Link
                    href="/creator/sales"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-lg">💰</span>
                    <span className="font-medium text-slate-700">Sales & Earnings</span>
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-lg">⚙️</span>
                    <span className="font-medium text-slate-700">Settings</span>
                  </Link>
                </div>

                <div className="border-t border-slate-100 py-2">
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors w-full text-left"
                  >
                    <span className="text-lg">🚪</span>
                    <span className="font-medium text-red-600">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <Link
              href="/auth/signin"
              className="text-slate-600 hover:text-slate-800 font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Join Now
            </Link>
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(showUserMenu || showNotifications) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowUserMenu(false)
            setShowNotifications(false)
          }}
        />
      )}
    </div>
  )
}