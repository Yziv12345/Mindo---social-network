"use client"

import { useState } from "react"
import Link from "next/link"

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const courseCategories = [
    { id: 'all', name: 'All Courses', count: 234 },
    { id: 'digital-art', name: 'Digital Art', count: 89 },
    { id: 'photography', name: 'Photography', count: 67 },
    { id: 'painting', name: 'Painting', count: 45 },
    { id: 'design', name: 'Design', count: 78 },
    { id: 'animation', name: 'Animation', count: 34 }
  ]

  const courses = [
    {
      id: 1,
      title: "Complete Digital Art Mastery",
      instructor: "Alex Chen",
      instructorUsername: "alexart",
      price: 199,
      originalPrice: 299,
      rating: 4.9,
      students: 1240,
      duration: "12 hours",
      lessons: 45,
      level: "Beginner to Advanced",
      category: "Digital Art",
      featured: true,
      bestseller: true
    },
    {
      id: 2,
      title: "Professional Photography Course",
      instructor: "Sarah Kim",
      instructorUsername: "sarahshots",
      price: 149,
      rating: 4.8,
      students: 890,
      duration: "8 hours",
      lessons: 32,
      level: "Intermediate",
      category: "Photography",
      featured: true
    },
    {
      id: 3,
      title: "Watercolor Painting Fundamentals",
      instructor: "Emma Wilson",
      instructorUsername: "emmawatercolors",
      price: 89,
      rating: 4.7,
      students: 567,
      duration: "6 hours",
      lessons: 24,
      level: "Beginner",
      category: "Painting"
    },
    {
      id: 4,
      title: "3D Character Design Workshop",
      instructor: "Mike Johnson",
      instructorUsername: "mike3d",
      price: 249,
      rating: 4.9,
      students: 445,
      duration: "15 hours",
      lessons: 52,
      level: "Advanced",
      category: "Design"
    },
    {
      id: 5,
      title: "UI/UX Design Principles",
      instructor: "Lisa Zhang",
      instructorUsername: "lisadesigns",
      price: 129,
      rating: 4.6,
      students: 678,
      duration: "10 hours",
      lessons: 38,
      level: "Intermediate",
      category: "Design"
    },
    {
      id: 6,
      title: "Animation Basics to Pro",
      instructor: "David Lee",
      instructorUsername: "davidanim",
      price: 179,
      rating: 4.8,
      students: 334,
      duration: "14 hours",
      lessons: 48,
      level: "Beginner to Advanced",
      category: "Animation"
    }
  ]

  const filteredCourses = courses.filter(course => 
    activeFilter === 'all' || 
    course.category.toLowerCase().replace(' ', '-') === activeFilter
  )

  const getLevelColor = (level: string) => {
    if (level.includes('Beginner')) return 'text-green-600 bg-green-100'
    if (level.includes('Intermediate')) return 'text-blue-600 bg-blue-100'
    if (level.includes('Advanced')) return 'text-purple-600 bg-purple-100'
    return 'text-slate-600 bg-slate-100'
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Creative Courses</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Learn from the best creators and master new creative skills with our comprehensive courses
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {courseCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="popular">🔥 Most Popular</option>
            <option value="newest">🆕 Newest</option>
            <option value="rating">⭐ Highest Rated</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💎 Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          <span className="mr-3">⭐</span>
          Featured Courses
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.filter(course => course.featured).map((course) => (
            <div key={course.id} className="creative-widget group cursor-pointer hover:shadow-xl transition-all duration-300">
              
              {/* Course Image */}
              <div className="w-full h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center mb-4 relative overflow-hidden">
                <span className="text-6xl text-white opacity-80">📚</span>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {course.featured && (
                    <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      ⭐ Featured
                    </span>
                  )}
                  {course.bestseller && (
                    <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      🔥 Bestseller
                    </span>
                  )}
                </div>

                {/* Discount Badge */}
                {course.originalPrice && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-slate-800 px-6 py-3 rounded-xl font-semibold hover:bg-slate-100 transition-colors">
                    View Course
                  </button>
                </div>
              </div>

              {/* Course Info */}
              <div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{course.title}</h3>
                
                <div className="flex items-center space-x-2 mb-3">
                  <div className="creative-user-avatar w-6 h-6 text-xs">
                    {course.instructor.charAt(0)}
                  </div>
                  <span className="text-sm text-slate-600">by {course.instructor}</span>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-sm text-slate-600">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-medium">{course.rating}</span>
                    <span>({course.students} students)</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-sm text-slate-600">
                  <span>🕒 {course.duration}</span>
                  <span>📝 {course.lessons} lessons</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-purple-600">${course.price}</span>
                    {course.originalPrice && (
                      <span className="text-slate-400 line-through">${course.originalPrice}</span>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Courses Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">All Courses</h2>
          <p className="text-slate-600">{filteredCourses.length} courses available</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="creative-widget group cursor-pointer hover:shadow-lg transition-all duration-300">
              
              {/* Course Thumbnail */}
              <div className="w-full h-32 bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 rounded-xl flex items-center justify-center mb-4 relative">
                <span className="text-3xl text-slate-600">📚</span>
                
                {/* Quick Preview */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
                  <button className="bg-white text-slate-800 px-4 py-2 rounded-lg font-medium text-sm">
                    Preview
                  </button>
                </div>
              </div>

              {/* Course Details */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2">{course.title}</h3>
                
                <p className="text-sm text-slate-600 mb-3">by {course.instructor}</p>

                <div className="flex items-center space-x-2 mb-3 text-sm">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-slate-500">({course.students})</span>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-600 mb-3">
                  <span>🕒 {course.duration}</span>
                  <span>📝 {course.lessons} lessons</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-purple-600">${course.price}</span>
                    {course.originalPrice && (
                      <span className="text-slate-400 line-through text-sm">${course.originalPrice}</span>
                    )}
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-xs ${getLevelColor(course.level)}`}>
                    {course.level.split(' ')[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center py-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Share Your Knowledge?</h2>
        <p className="text-xl mb-8 opacity-90">Create and sell your own courses to thousands of eager learners</p>
        <Link href="/course/create" className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors inline-flex items-center space-x-2">
          <span>🎓</span>
          <span>Create Your Course</span>
        </Link>
      </div>
    </div>
  )
}
