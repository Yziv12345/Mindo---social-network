"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Chip,
  IconButton,
  Paper,
  Collapse,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Fab,
  Tooltip
} from "@mui/material"
import {
  Palette,
  School,
  LiveTv,
  Article,
  PhotoCamera,
  Videocam,
  Poll,
  AttachFile,
  Send,
  ExpandMore,
  ExpandLess,
  Public,
  People,
  PersonAdd
} from "@mui/icons-material"

interface CreatePostProps {
  onPostCreated?: (post: any) => void
}

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const { user } = useAuth()
  const [content, setContent] = useState("")
  const [postType, setPostType] = useState<'post' | 'artwork' | 'course' | 'live'>('post')
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [tags, setTags] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [privacy, setPrivacy] = useState("public")

  const postTypes = [
    { value: 'post', label: 'Post', icon: <Article />, description: 'Share thoughts and updates', color: '#757575' },
    { value: 'artwork', label: 'Artwork', icon: <Palette />, description: 'Showcase and sell your art', color: '#9C27B0' },
    { value: 'course', label: 'Course', icon: <School />, description: 'Create educational content', color: '#2196F3' },
    { value: 'live', label: 'Live Stream', icon: <LiveTv />, description: 'Go live with your audience', color: '#F44336' }
  ]

  const categories = [
    'Digital Art', 'Photography', 'Painting', 'Sculpture', '3D Design',
    'Illustration', 'UI/UX Design', 'Animation', 'Graphic Design', 'Mixed Media'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsLoading(true)

    try {
      // Mock post creation - replace with actual API call
      const newPost = {
        id: Date.now().toString(),
        content,
        type: postType,
        price: price ? parseFloat(price) : undefined,
        category: category || undefined,
        tags: tags ? tags.split(',').map(tag => tag.trim()) : undefined,
        createdAt: new Date().toISOString(),
        author: {
          id: user?.id || 'current-user',
          name: user?.name || 'Current User',
          username: user?.username || 'currentuser'
        },
        likes: [],
        comments: [],
        _count: {
          likes: 0,
          comments: 0
        }
      }

      onPostCreated?.(newPost)
      
      // Reset form
      setContent("")
      setPrice("")
      setCategory("")
      setTags("")
      setPostType('post')
      setShowAdvanced(false)
      
    } catch (error) {
      console.error("Error creating post:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <Card elevation={2} sx={{ textAlign: "center", p: 4, borderRadius: 3 }}>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          Sign in to share your creativity with the community
        </Typography>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(45deg, #667eea, #764ba2)",
            textTransform: "none",
            borderRadius: 2
          }}
        >
          Sign In
        </Button>
      </Card>
    )
  }

  return (
    <Card elevation={2} sx={{ borderRadius: 3, overflow: "visible" }}>
      <CardContent sx={{ p: 3 }}>
        <Box component="form" onSubmit={handleSubmit}>
          
          {/* User Info */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Avatar
              sx={{
                width: 48,
                height: 48,
                background: "linear-gradient(45deg, #667eea, #764ba2)",
                mr: 2
              }}
            >
              {user.name?.charAt(0) || user.username?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                {user.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Share your creativity
              </Typography>
            </Box>
          </Box>

          {/* Post Type Selection */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {postTypes.map((type) => (
              <Grid item xs={6} sm={3} key={type.value}>
                <Paper
                  elevation={postType === type.value ? 4 : 1}
                  sx={{
                    p: 2,
                    cursor: "pointer",
                    textAlign: "center",
                    border: postType === type.value ? `2px solid ${type.color}` : "2px solid transparent",
                    backgroundColor: postType === type.value ? `${type.color}10` : "white",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      elevation: 3,
                      transform: "translateY(-2px)"
                    }
                  }}
                  onClick={() => setPostType(type.value as any)}
                >
                  <Box sx={{ color: type.color, mb: 1 }}>
                    {type.icon}
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                    {type.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {type.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Content Input */}
          <TextField
            fullWidth
            multiline
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`What's on your creative mind? ${
              postType === 'artwork' ? 'Describe your artwork...' :
              postType === 'course' ? 'Tell us about your course...' :
              postType === 'live' ? 'What will you be streaming?' :
              'Share your thoughts...'
            }`}
            sx={{ mb: 3 }}
            variant="outlined"
          />

          {/* Advanced Options */}
          {(postType === 'artwork' || postType === 'course') && (
            <Box sx={{ mb: 3 }}>
              <Button
                startIcon={showAdvanced ? <ExpandLess /> : <ExpandMore />}
                onClick={() => setShowAdvanced(!showAdvanced)}
                sx={{ mb: 2, textTransform: "none" }}
              >
                Advanced Options
              </Button>

              <Collapse in={showAdvanced}>
                <Paper elevation={1} sx={{ p: 3, backgroundColor: "#f8f9fa" }}>
                  <Grid container spacing={3}>
                    
                    {/* Price */}
                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        type="number"
                        label="Price (USD)"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        InputProps={{
                          startAdornment: <Typography sx={{ mr: 1, color: "text.secondary" }}>$</Typography>
                        }}
                        inputProps={{ min: 0, step: 0.01 }}
                      />
                    </Grid>

                    {/* Category */}
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel>Category</InputLabel>
                        <Select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          label="Category"
                        >
                          <MenuItem value="">Select category</MenuItem>
                          {categories.map((cat) => (
                            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    {/* Tags */}
                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        label="Tags"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="abstract, modern, colorful"
                        helperText="Separate tags with commas"
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Collapse>
            </Box>
          )}

          {/* Media Upload */}
          <Paper
            elevation={1}
            sx={{
              p: 4,
              textAlign: "center",
              border: "2px dashed #ccc",
              backgroundColor: "#fafafa",
              cursor: "pointer",
              mb: 3,
              "&:hover": {
                borderColor: "#667eea",
                backgroundColor: "#f5f5ff"
              }
            }}
          >
            <AttachFile sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              Add media to your {postType}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {postType === 'artwork' ? 'Upload images of your artwork' :
               postType === 'course' ? 'Add course preview or materials' :
               'Upload images, videos, or files'}
            </Typography>
            <Button variant="outlined" sx={{ textTransform: "none" }}>
              Choose Files
            </Button>
          </Paper>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pt: 2, borderTop: "1px solid #eee" }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Tooltip title="Add Photo">
                <IconButton>
                  <PhotoCamera />
                </IconButton>
              </Tooltip>
              <Tooltip title="Add Video">
                <IconButton>
                  <Videocam />
                </IconButton>
              </Tooltip>
              <Tooltip title="Create Poll">
                <IconButton>
                  <Poll />
                </IconButton>
              </Tooltip>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {/* Privacy Setting */}
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={privacy}
                  onChange={(e) => setPrivacy(e.target.value)}
                  startAdornment={
                    privacy === "public" ? <Public sx={{ mr: 1 }} /> :
                    privacy === "followers" ? <People sx={{ mr: 1 }} /> :
                    <PersonAdd sx={{ mr: 1 }} />
                  }
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="followers">Followers</MenuItem>
                  <MenuItem value="friends">Friends</MenuItem>
                </Select>
              </FormControl>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                disabled={!content.trim() || isLoading}
                startIcon={isLoading ? null : postTypes.find(t => t.value === postType)?.icon}
                sx={{
                  background: `linear-gradient(45deg, ${postTypes.find(t => t.value === postType)?.color}, ${postTypes.find(t => t.value === postType)?.color}dd)`,
                  textTransform: "none",
                  borderRadius: 2,
                  px: 3
                }}
              >
                {isLoading ? (
                  <>
                    <LinearProgress sx={{ width: 20, mr: 1 }} />
                    Publishing...
                  </>
                ) : (
                  postType === 'artwork' ? 'Share Artwork' :
                  postType === 'course' ? 'Publish Course' :
                  postType === 'live' ? 'Go Live' :
                  'Share Post'
                )}
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}