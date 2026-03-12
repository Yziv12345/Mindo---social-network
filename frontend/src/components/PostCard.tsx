"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { postsAPI } from "../lib/api"
import Image from "next/image"
import {
  Card,
  CardContent,
  CardActions,
  Avatar,
  Typography,
  IconButton,
  Button,
  Box,
  Chip,
  TextField,
  Collapse,
  Divider,
  Paper,
  Grid,
  Badge
} from "@mui/material"
import {
  Favorite,
  FavoriteBorder,
  ChatBubbleOutline,
  Share,
  MoreVert,
  Send,
  Bookmark,
  BookmarkBorder,
  ShoppingCart,
  PlayArrow,
  School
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
}

interface PostCardProps {
  post: Post
  onLike: (postId: string) => void
  onComment: (postId: string, content: string) => void
}

export default function PostCard({ post, onLike, onComment }: PostCardProps) {
  const { user } = useAuth()
  const [commentText, setCommentText] = useState("")
  const [showComments, setShowComments] = useState(false)
  const [isLiked, setIsLiked] = useState(
    post.likes.some(like => like.user.id === user?.id)
  )
  const [isBookmarked, setIsBookmarked] = useState(false)

  const handleLike = async () => {
    try {
      const response = await postsAPI.like(post.id)
      const { liked } = response.data
      setIsLiked(liked)
      onLike(post.id)
    } catch (error) {
      console.error("Error liking post:", error)
    }
  }

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return

    try {
      await postsAPI.addComment(post.id, { content: commentText })
      onComment(post.id, commentText)
      setCommentText("")
    } catch (error) {
      console.error("Error commenting:", error)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'artwork': return <ShoppingCart />
      case 'course': return <School />
      case 'live': return <PlayArrow />
      default: return null
    }
  }

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'artwork': return '#9C27B0'
      case 'course': return '#2196F3'
      case 'live': return '#F44336'
      default: return '#757575'
    }
  }

  return (
    <Card
      elevation={2}
      sx={{
        mb: 3,
        borderRadius: 3,
        overflow: "visible",
        position: "relative",
        "&:hover": {
          elevation: 4,
          transform: "translateY(-2px)",
          transition: "all 0.3s ease"
        }
      }}
    >
      {/* Post Type Badge */}
      {(post as any).type && (post as any).type !== 'post' && (
        <Chip
          icon={getPostTypeIcon((post as any).type)}
          label={(post as any).type.charAt(0).toUpperCase() + (post as any).type.slice(1)}
          size="small"
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 1,
            backgroundColor: getPostTypeColor((post as any).type),
            color: "white",
            fontWeight: "bold"
          }}
        />
      )}

      <CardContent sx={{ pb: 1 }}>
        {/* Post Header */}
        <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#4CAF50",
                  border: "2px solid white"
                }}
              />
            }
          >
            <Avatar
              sx={{
                width: 48,
                height: 48,
                background: "linear-gradient(45deg, #667eea, #764ba2)",
                mr: 2
              }}
            >
              {post.author.avatar ? (
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={48}
                  height={48}
                  style={{ borderRadius: "50%" }}
                />
              ) : (
                post.author.name?.charAt(0) || post.author.username.charAt(0)
              )}
            </Avatar>
          </Badge>
          
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mr: 1 }}>
                {post.author.name}
              </Typography>
              <Chip label="✓" size="small" color="primary" sx={{ minWidth: 20, height: 20 }} />
            </Box>
            <Typography variant="body2" color="text.secondary">
              @{post.author.username} • {formatDate(post.createdAt)}
            </Typography>
          </Box>

          <IconButton size="small">
            <MoreVert />
          </IconButton>
        </Box>

        {/* Post Content */}
        <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
          {post.content}
        </Typography>

        {/* Post Image */}
        {post.image && (
          <Box
            sx={{
              borderRadius: 2,
              overflow: "hidden",
              mb: 2,
              position: "relative",
              "&:hover img": {
                transform: "scale(1.02)"
              }
            }}
          >
            <Image
              src={post.image}
              alt="Post image"
              width={600}
              height={400}
              style={{
                width: "100%",
                height: "auto",
                transition: "transform 0.3s ease"
              }}
            />
          </Box>
        )}

        {/* Tags */}
        {(post as any).tags && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
            {(post as any).tags.map((tag: string, index: number) => (
              <Chip
                key={index}
                label={`#${tag}`}
                size="small"
                variant="outlined"
                sx={{ fontSize: "0.75rem" }}
              />
            ))}
          </Box>
        )}

        {/* Price & Category */}
        {((post as any).price || (post as any).category) && (
          <Paper
            elevation={1}
            sx={{
              p: 2,
              mb: 2,
              background: "linear-gradient(45deg, #f3e5f5, #e8f5e8)",
              border: "1px solid #e1bee7"
            }}
          >
            <Grid container justifyContent="space-between" alignItems="center">
              {(post as any).category && (
                <Grid item>
                  <Typography variant="subtitle2" color="primary" sx={{ fontWeight: "bold" }}>
                    {(post as any).category}
                  </Typography>
                </Grid>
              )}
              {(post as any).price && (
                <Grid item>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      background: "linear-gradient(45deg, #667eea, #764ba2)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent"
                    }}
                  >
                    ${(post as any).price}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>
        )}
      </CardContent>

      {/* Post Actions */}
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            onClick={handleLike}
            color={isLiked ? "error" : "default"}
            sx={{
              "&:hover": {
                backgroundColor: isLiked ? "rgba(244, 67, 54, 0.1)" : "rgba(0, 0, 0, 0.04)"
              }
            }}
          >
            <Badge badgeContent={post._count.likes} color="error" showZero={false}>
              {isLiked ? <Favorite /> : <FavoriteBorder />}
            </Badge>
          </IconButton>

          <IconButton
            onClick={() => setShowComments(!showComments)}
            color={showComments ? "primary" : "default"}
          >
            <Badge badgeContent={post._count.comments} color="primary" showZero={false}>
              <ChatBubbleOutline />
            </Badge>
          </IconButton>

          <IconButton>
            <Share />
          </IconButton>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            onClick={() => setIsBookmarked(!isBookmarked)}
            color={isBookmarked ? "warning" : "default"}
          >
            {isBookmarked ? <Bookmark /> : <BookmarkBorder />}
          </IconButton>

          {/* Action Buttons */}
          {(post as any).price && (
            <Button
              variant="contained"
              startIcon={getPostTypeIcon((post as any).type)}
              sx={{
                background: `linear-gradient(45deg, ${getPostTypeColor((post as any).type)}, ${getPostTypeColor((post as any).type)}dd)`,
                textTransform: "none",
                borderRadius: 2
              }}
            >
              {(post as any).type === 'course' ? 'Enroll' : 'Purchase'}
            </Button>
          )}

          {(post as any).type === 'live' && (
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              color="error"
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Join Live
            </Button>
          )}
        </Box>
      </CardActions>

      {/* Comments Section */}
      <Collapse in={showComments}>
        <Divider />
        <CardContent>
          {/* Comment Form */}
          {user && (
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    background: "linear-gradient(45deg, #667eea, #764ba2)"
                  }}
                >
                  {user.name?.charAt(0) || user.username?.charAt(0)}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Write a thoughtful comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleComment(e)
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <IconButton
                          size="small"
                          onClick={handleComment}
                          disabled={!commentText.trim()}
                          color="primary"
                        >
                          <Send />
                        </IconButton>
                      )
                    }}
                  />
                </Box>
              </Box>
            </Box>
          )}

          {/* Comments List */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {post.comments.map((comment) => (
              <Box key={comment.id} sx={{ display: "flex", gap: 2 }}>
                <Avatar
                  sx={{ width: 32, height: 32, background: "linear-gradient(45deg, #757575, #424242)" }}
                >
                  {comment.user.avatar ? (
                    <Image
                      src={comment.user.avatar}
                      alt={comment.user.name}
                      width={32}
                      height={32}
                      style={{ borderRadius: "50%" }}
                    />
                  ) : (
                    comment.user.name?.charAt(0) || comment.user.username.charAt(0)
                  )}
                </Avatar>
                <Paper
                  elevation={1}
                  sx={{
                    flexGrow: 1,
                    p: 2,
                    backgroundColor: "#f5f5f5",
                    borderRadius: 2
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold", mr: 1 }}>
                      {comment.user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      @{comment.user.username} • {formatDate(comment.createdAt)}
                    </Typography>
                  </Box>
                  <Typography variant="body2">{comment.content}</Typography>
                  <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    <Button size="small" startIcon={<FavoriteBorder />}>
                      Like
                    </Button>
                    <Button size="small" startIcon={<ChatBubbleOutline />}>
                      Reply
                    </Button>
                  </Box>
                </Paper>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Collapse>
    </Card>
  )
}

