"use client"

import { useEffect, useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { postsAPI } from "../lib/api"
import CreatePost from "./CreatePost"
import PostCard from "./PostCard"
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Paper,
  CircularProgress,
  Card,
  CardContent,
  Button,
  Grid
} from "@mui/material"
import {
  AutoAwesome,
  People,
  Store,
  Palette
} from "@mui/icons-material"

interface Post {
  id: string
  content: string
  image?: string
  createdAt: string
  author: {
    id: string
    name: string
    username: string
    avatar?: string
  }
  likes: Array<{
    id: string
    user: {
      id: string
      name: string
      username: string
    }
  }>
  comments: Array<{
    id: string
    content: string
    createdAt: string
    user: {
      id: string
      name: string
      username: string
      avatar?: string
    }
  }>
  _count: {
    likes: number
    comments: number
  }
  type?: 'post' | 'artwork' | 'course' | 'live'
  price?: number
  category?: string
  tags?: string[]
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('for-you')
  const { user } = useAuth()

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await postsAPI.getAll()
      setPosts(response.data)
    } catch (error) {
      console.error("Error fetching posts:", error)
      
      // Fallback to mock creative marketplace data
      const mockCreativePosts: Post[] = [
        {
          id: "1",
          content: "Just finished this amazing digital artwork! 🎨 Spent 20 hours perfecting every detail. Available for purchase - perfect for modern home decor!",
          image: null,
          createdAt: new Date().toISOString(),
          author: {
            id: "artist1",
            name: "Alex Chen",
            username: "alexart",
            avatar: null
          },
          likes: [],
          comments: [],
          _count: { likes: 45, comments: 12 },
          type: 'artwork',
          price: 150,
          category: 'Digital Art',
          tags: ['abstract', 'modern', 'colorful']
        },
        {
          id: "2",
          content: "New photography course is live! 📸 Learn professional portrait techniques in just 4 weeks. Early bird discount available!",
          image: null,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          author: {
            id: "photographer1",
            name: "Sarah Kim",
            username: "sarahshots",
            avatar: null
          },
          likes: [],
          comments: [],
          _count: { likes: 78, comments: 23 },
          type: 'course',
          price: 89,
          category: 'Photography',
          tags: ['portrait', 'lighting', 'professional']
        },
        {
          id: "3",
          content: "Going live in 10 minutes! 🔴 Will be demonstrating watercolor techniques and answering your questions. Don't miss it!",
          image: null,
          createdAt: new Date(Date.now() - 1800000).toISOString(),
          author: {
            id: "painter1",
            name: "Emma Wilson",
            username: "emmawatercolors",
            avatar: null
          },
          likes: [],
          comments: [],
          _count: { likes: 32, comments: 8 },
          type: 'live',
          category: 'Painting',
          tags: ['watercolor', 'live', 'tutorial']
        },
        {
          id: "4",
          content: "Sharing my latest 3D sculpture design! This piece represents the harmony between nature and technology. What do you think? 🌿⚡",
          image: null,
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          author: {
            id: "sculptor1",
            name: "Mike Johnson",
            username: "mike3d",
            avatar: null
          },
          likes: [],
          comments: [],
          _count: { likes: 67, comments: 19 },
          type: 'artwork',
          price: 300,
          category: '3D Art',
          tags: ['sculpture', '3d', 'nature', 'technology']
        }
      ]
      
      setPosts(mockCreativePosts)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts])
  }

  const handleLike = (postId: string) => {
    // Update the post's like count in the local state
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, _count: { ...post._count, likes: post._count.likes + 1 } }
          : post
      )
    )
  }

  const handleComment = (postId: string, content: string) => {
    // Update the post's comment count in the local state
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, _count: { ...post._count, comments: post._count.comments + 1 } }
          : post
      )
    )
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'artwork': return '🎨'
      case 'course': return '📚'
      case 'live': return '🔴'
      default: return '📝'
    }
  }

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'artwork': return 'from-purple-500 to-pink-500'
      case 'course': return 'from-blue-500 to-indigo-500'
      case 'live': return 'from-red-500 to-orange-500'
      default: return 'from-slate-500 to-slate-600'
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      
      {/* Feed Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold", mb: 1 }}>
          Creative Feed
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Discover amazing art, courses, and connect with creators
        </Typography>
      </Box>

      {/* Feed Tabs */}
      <Paper elevation={1} sx={{ mb: 4, borderRadius: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          variant="fullWidth"
          sx={{
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: "1rem"
            }
          }}
        >
          <Tab
            value="for-you"
            icon={<AutoAwesome />}
            iconPosition="start"
            label="For You"
          />
          <Tab
            value="following"
            icon={<People />}
            iconPosition="start"
            label="Following"
          />
          <Tab
            value="marketplace"
            icon={<Store />}
            iconPosition="start"
            label="Marketplace"
          />
        </Tabs>
      </Paper>

      {/* Create Post */}
      {user && (
        <Box sx={{ mb: 4 }}>
          <CreatePost onPostCreated={handlePostCreated} />
        </Box>
      )}

      {/* Posts Feed */}
      <Box>
        {isLoading ? (
          // Loading Skeletons
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} elevation={2} sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        backgroundColor: "#e0e0e0",
                        mr: 2,
                        animation: "pulse 1.5s ease-in-out infinite"
                      }}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Box
                        sx={{
                          height: 16,
                          backgroundColor: "#e0e0e0",
                          borderRadius: 1,
                          mb: 1,
                          width: "40%",
                          animation: "pulse 1.5s ease-in-out infinite"
                        }}
                      />
                      <Box
                        sx={{
                          height: 12,
                          backgroundColor: "#e0e0e0",
                          borderRadius: 1,
                          width: "30%",
                          animation: "pulse 1.5s ease-in-out infinite"
                        }}
                      />
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      height: 16,
                      backgroundColor: "#e0e0e0",
                      borderRadius: 1,
                      mb: 1,
                      animation: "pulse 1.5s ease-in-out infinite"
                    }}
                  />
                  <Box
                    sx={{
                      height: 16,
                      backgroundColor: "#e0e0e0",
                      borderRadius: 1,
                      mb: 2,
                      width: "80%",
                      animation: "pulse 1.5s ease-in-out infinite"
                    }}
                  />
                  <Box
                    sx={{
                      height: 200,
                      backgroundColor: "#e0e0e0",
                      borderRadius: 2,
                      animation: "pulse 1.5s ease-in-out infinite"
                    }}
                  />
                </CardContent>
              </Card>
            ))}
          </Box>
        ) : posts.length === 0 ? (
          // Empty State
          <Card elevation={2} sx={{ textAlign: "center", py: 8, borderRadius: 3 }}>
            <CardContent>
              <Box
                sx={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background: "linear-gradient(45deg, #f3e5f5, #e8f5e8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 3
                }}
              >
                <Palette sx={{ fontSize: 48, color: "#9C27B0" }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                {activeTab === 'following' ? 'No posts from creators you follow' : 'No posts yet'}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {activeTab === 'following' 
                  ? 'Follow some creators to see their amazing work here'
                  : 'Be the first to share your creativity with the community!'}
              </Typography>
              {user && (
                <Button
                  variant="contained"
                  startIcon={<AutoAwesome />}
                  sx={{
                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                    textTransform: "none",
                    borderRadius: 2,
                    px: 4,
                    py: 1.5
                  }}
                >
                  Create Your First Post
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          // Posts
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))}
          </Box>
        )}
      </Box>
    </Container>
  )
}