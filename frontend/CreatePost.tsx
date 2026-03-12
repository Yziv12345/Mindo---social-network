"use client"

import { useState } from "react"
import { useAuth } from "./src/contexts/AuthContext"
import { postsAPI } from "./src/lib/api"
import Image from "next/image"

interface CreatePostProps {
  onPostCreated: () => void
}

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const { user } = useAuth()
  const [content, setContent] = useState("")
  const [image, setImage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsSubmitting(true)
    setError("")

    try {
      await postsAPI.create({
        content: content.trim(),
        image: image.trim() || undefined
      })
      
      setContent("")
      setImage("")
      onPostCreated()
    } catch (error: any) {
      setError(error.response?.data?.error || "Failed to create post")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setImage(url)
  }

  if (!user) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={user.name}
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <span className="text-gray-600 font-semibold">
              {user.name?.charAt(0) || user.username.charAt(0)}
            </span>
          )}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{user.name}</h3>
          <p className="text-sm text-gray-500">@{user.username}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={3}
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {content.length}/500
            </span>
          </div>
        </div>

        <div>
          <input
            type="url"
            value={image}
            onChange={handleImageChange}
            placeholder="Add an image URL (optional)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {image && (
          <div className="mt-4">
            <Image
              src={image}
              alt="Preview"
              width={300}
              height={200}
              className="rounded-lg object-cover"
              onError={() => setImage("")}
            />
          </div>
        )}

            {error && (
            <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                {error}
            </div>
            )}

            <div className="flex justify-end">
            <button
                type="submit"
                disabled={!content.trim() || isSubmitting}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {isSubmitting ? "Posting..." : "Post"}
            </button>
            </div>
        </form>
        </div>
    )
    }