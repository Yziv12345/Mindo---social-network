"use client"

import { ReactNode, useEffect, useState, useRef } from "react"
import Link from "next/link"

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
  leftContent: {
    headline: string[]
    description: string
    features: Array<{
      icon: string
      title: string
      desc: string
    }>
    stats: Array<{
      number: string
      label: string
    }>
  }
}

export default function AuthLayout({ children, title, subtitle, leftContent }: AuthLayoutProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [focusedField, setFocusedField] = useState(null)
  const containerRef = useRef(null)

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Interactive background particles
  const generateParticles = () => {
    return Array.from({ length: 20 }, (_, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full opacity-20 animate-pulse"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 3}s`,
          animationDuration: `${2 + Math.random() * 4}s`
        }}
      />
    ))
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900"
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x * 0.1}% ${mousePosition.y * 0.1}%, rgba(99, 102, 241, 0.3) 0%, transparent 50%),
          radial-gradient(circle at ${100 - mousePosition.x * 0.1}% ${100 - mousePosition.y * 0.1}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
          linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #312e81 50%, #581c87 75%, #7c3aed 100%)
        `
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {generateParticles()}
        
        {/* Large Floating Shapes */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"
          style={{
            left: `${20 + mousePosition.x * 0.02}%`,
            top: `${10 + mousePosition.y * 0.02}%`,
            transform: `translate(-50%, -50%) scale(${1 + Math.sin(Date.now() * 0.001) * 0.1})`
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-gradient-to-br from-pink-500/20 to-rose-600/20 rounded-full blur-3xl animate-pulse"
          style={{
            right: `${10 + mousePosition.x * 0.03}%`,
            bottom: `${20 + mousePosition.y * 0.03}%`,
            transform: `translate(50%, 50%) scale(${1 + Math.cos(Date.now() * 0.0015) * 0.1})`
          }}
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex">
        
        {/* Left Side - Dynamic Branding */}
        <div className="hidden lg:flex lg:w-2/5 p-12 flex-col justify-center relative">
          {/* Floating Logo */}
          <div className="absolute top-12 left-12">
            <div className="relative group">
              <div 
                className="w-20 h-20 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
                style={{
                  transform: `translateY(${Math.sin(Date.now() * 0.002) * 5}px) rotate(${Math.cos(Date.now() * 0.001) * 2}deg)`
                }}
              >
                <span className="text-white font-black text-3xl">M</span>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-12 text-white">
            <div className="space-y-6">
              <h1 className="text-7xl font-black leading-tight">
                {leftContent.headline.map((line, index) => (
                  <span 
                    key={index}
                    className={`block ${index === leftContent.headline.length - 1 ? 'bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent' : ''}`}
                  >
                    {line}
                  </span>
                ))}
              </h1>
              <p className="text-2xl text-indigo-200 leading-relaxed max-w-lg">
                {leftContent.description}
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-indigo-300 mb-6">
                {title === "Sign In" ? "What's Waiting for You" : "Your Journey Begins"}
              </h3>
              <div className="space-y-4">
                {leftContent.features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-4 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105"
                    style={{
                      transform: `translateX(${Math.sin(Date.now() * 0.001 + index) * 5}px)`
                    }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <span className="text-2xl">{feature.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{feature.title}</h4>
                      <p className="text-indigo-200 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {leftContent.stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  style={{
                    transform: `translateY(${Math.sin(Date.now() * 0.001 + index) * 3}px)`
                  }}
                >
                  <div className="text-2xl font-black text-white">{stat.number}</div>
                  <div className="text-indigo-300 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
          <div className="w-full max-w-lg">
            
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-12">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                  <span className="text-white font-black text-3xl">M</span>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              </div>
              <h1 className="text-4xl font-black text-white mb-2">{title}</h1>
              <p className="text-indigo-200">{subtitle}</p>
            </div>

            {/* Floating Form Container */}
            <div 
              className="relative group"
              style={{
                transform: `translateY(${focusedField ? -10 : 0}px)`,
                transition: 'transform 0.5s ease'
              }}
            >
              {/* Form Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Form Content */}
              <div className="relative p-8 lg:p-10">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Shared Input Component
interface AuthInputProps {
  label: string;
  type?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
  error?: string;
  required?: boolean;
}

export function AuthInput({ 
  label, 
  type = "text", 
  name, 
  value, 
  onChange, 
  onFocus, 
  onBlur, 
  placeholder, 
  icon, 
  rightIcon, 
  error, 
  required = false 
}: AuthInputProps) {
  return (
    <div className="relative group">
      <label htmlFor={name} className="block text-sm font-bold text-indigo-200 mb-3">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`w-full px-6 py-4 ${icon ? 'pl-14' : ''} ${rightIcon ? 'pr-14' : ''} bg-white/10 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-indigo-300 font-medium transition-all duration-300 focus:bg-white/20 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/20 focus:scale-105 ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : 'border-white/20'}`}
          placeholder={placeholder}
          required={required}
        />
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <span className="text-indigo-400 text-xl">{icon}</span>
          </div>
        )}
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-5 flex items-center">
            {rightIcon}
          </div>
        )}
        {value && !error && !rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-5 flex items-center">
            <span className="text-green-400 text-xl animate-bounce">✅</span>
          </div>
        )}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-400 flex items-center space-x-1 animate-slide-up">
          <span>⚠️</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

// Shared Button Component
interface AuthButtonProps {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

export function AuthButton({ 
  children, 
  type = "button", 
  disabled = false, 
  loading = false, 
  onClick, 
  variant = "primary" 
}: AuthButtonProps) {
  const baseClasses = "w-full relative overflow-hidden px-8 py-4 font-bold text-lg rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 focus:scale-105 focus:ring-4"
  
  const variants = {
    primary: `${baseClasses} bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white hover:shadow-indigo-500/25 focus:ring-indigo-400/30 ${
      disabled || loading ? 'opacity-75 cursor-not-allowed' : 'hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600'
    }`,
    secondary: `${baseClasses} bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:border-indigo-400/50`
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={variants[variant]}
      style={variant === 'primary' ? {
        boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3), 0 0 0 1px rgba(255,255,255,0.1) inset'
      } : {}}
    >
      {loading ? (
        <div className="flex items-center justify-center space-x-3">
          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
      
      {/* Button Glow Effect */}
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 rounded-2xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
      )}
    </button>
  )
}
