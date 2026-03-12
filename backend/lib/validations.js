const { z } = require('zod')

// User Validation Schemas
const userRegistrationSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
    .toLowerCase(),
  
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters')
    .toLowerCase(),
  
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password must be less than 100 characters')
})

const userLoginSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  
  password: z.string()
    .min(1, 'Password is required')
})

const userUpdateSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces')
    .optional(),
  
  bio: z.string()
    .max(500, 'Bio must be less than 500 characters')
    .optional(),
  
  location: z.string()
    .max(100, 'Location must be less than 100 characters')
    .optional(),
  
  website: z.string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
  
  birthDate: z.string()
    .datetime()
    .optional(),
  
  isPrivate: z.boolean().optional(),
  allowMessages: z.boolean().optional(),
  showOnline: z.boolean().optional()
})

// Post Validation Schemas
const postCreateSchema = z.object({
  content: z.string()
    .min(1, 'Post content cannot be empty')
    .max(2000, 'Post content must be less than 2000 characters'),
  
  images: z.array(z.string().url('Invalid image URL'))
    .max(4, 'Maximum 4 images allowed')
    .optional(),
  
  video: z.string()
    .url('Invalid video URL')
    .optional(),
  
  type: z.enum(['TEXT', 'IMAGE', 'VIDEO', 'POLL', 'LINK'])
    .default('TEXT'),
  
  visibility: z.enum(['PUBLIC', 'FOLLOWERS', 'PRIVATE'])
    .default('PUBLIC')
})

const postUpdateSchema = z.object({
  content: z.string()
    .min(1, 'Post content cannot be empty')
    .max(2000, 'Post content must be less than 2000 characters')
    .optional(),
  
  visibility: z.enum(['PUBLIC', 'FOLLOWERS', 'PRIVATE'])
    .optional(),
  
  isPinned: z.boolean().optional()
})

// Comment Validation Schemas
const commentCreateSchema = z.object({
  content: z.string()
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must be less than 1000 characters'),
  
  parentId: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid parent comment ID')
    .optional()
})

const commentUpdateSchema = z.object({
  content: z.string()
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must be less than 1000 characters')
})

// Message Validation Schemas
const messageCreateSchema = z.object({
  content: z.string()
    .min(1, 'Message cannot be empty')
    .max(1000, 'Message must be less than 1000 characters'),
  
  receiverId: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid receiver ID'),
  
  type: z.enum(['TEXT', 'IMAGE', 'VIDEO', 'FILE'])
    .default('TEXT')
})

// Report Validation Schemas
const reportCreateSchema = z.object({
  reason: z.enum([
    'SPAM',
    'HARASSMENT', 
    'HATE_SPEECH',
    'VIOLENCE',
    'NUDITY',
    'MISINFORMATION',
    'COPYRIGHT',
    'OTHER'
  ]),
  
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  
  reportedUserId: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID')
    .optional(),
  
  reportedPostId: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid post ID')
    .optional(),
  
  reportedCommentId: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid comment ID')
    .optional()
}).refine(
  data => data.reportedUserId || data.reportedPostId || data.reportedCommentId,
  {
    message: "At least one item must be reported (user, post, or comment)",
    path: ["reportedUserId"]
  }
)

// Search and Filter Schemas
const searchSchema = z.object({
  query: z.string()
    .min(1, 'Search query cannot be empty')
    .max(100, 'Search query must be less than 100 characters'),
  
  type: z.enum(['users', 'posts', 'hashtags', 'all'])
    .default('all'),
  
  limit: z.number()
    .int()
    .min(1)
    .max(50)
    .default(20),
  
  offset: z.number()
    .int()
    .min(0)
    .default(0)
})

const paginationSchema = z.object({
  page: z.number()
    .int()
    .min(1)
    .default(1),
  
  limit: z.number()
    .int()
    .min(1)
    .max(100)
    .default(20),
  
  sortBy: z.string()
    .default('createdAt'),
  
  sortOrder: z.enum(['asc', 'desc'])
    .default('desc')
})

// File Upload Schemas
const fileUploadSchema = z.object({
  type: z.enum(['image', 'video', 'document']),
  
  maxSize: z.number()
    .int()
    .positive()
    .default(10 * 1024 * 1024), // 10MB
  
  allowedTypes: z.array(z.string())
    .default(['image/jpeg', 'image/png', 'image/gif', 'image/webp'])
})

// Notification Preferences Schema
const notificationPreferencesSchema = z.object({
  likes: z.boolean().default(true),
  comments: z.boolean().default(true),
  follows: z.boolean().default(true),
  mentions: z.boolean().default(true),
  messages: z.boolean().default(true),
  system: z.boolean().default(true),
  email: z.boolean().default(false),
  push: z.boolean().default(true)
})

// MongoDB ObjectId validation
const objectIdSchema = z.string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')

// Utility function to validate MongoDB ObjectIds
const validateObjectId = (id) => {
  try {
    return objectIdSchema.parse(id)
  } catch (error) {
    throw new Error('Invalid ObjectId format')
  }
}

// Utility function to validate request body
const validateRequestBody = (schema) => {
  return (req, res, next) => {
    try {
      req.validatedData = schema.parse(req.body)
      next()
    } catch (error) {
      const formattedErrors = error.errors?.map(err => ({
        field: err.path.join('.'),
        message: err.message
      })) || [{ field: 'general', message: 'Validation failed' }]
      
      return res.status(400).json({
        error: 'Validation failed',
        details: formattedErrors
      })
    }
  }
}

// Utility function to validate query parameters
const validateQueryParams = (schema) => {
  return (req, res, next) => {
    try {
      // Convert string numbers to actual numbers for query params
      const processedQuery = { ...req.query }
      Object.keys(processedQuery).forEach(key => {
        const value = processedQuery[key]
        if (value && !isNaN(value) && !isNaN(parseFloat(value))) {
          processedQuery[key] = parseFloat(value)
        }
      })
      
      req.validatedQuery = schema.parse(processedQuery)
      next()
    } catch (error) {
      const formattedErrors = error.errors?.map(err => ({
        field: err.path.join('.'),
        message: err.message
      })) || [{ field: 'general', message: 'Query validation failed' }]
      
      return res.status(400).json({
        error: 'Query validation failed',
        details: formattedErrors
      })
    }
  }
}

module.exports = {
  // User schemas
  userRegistrationSchema,
  userLoginSchema,
  userUpdateSchema,
  
  // Post schemas
  postCreateSchema,
  postUpdateSchema,
  
  // Comment schemas
  commentCreateSchema,
  commentUpdateSchema,
  
  // Message schemas
  messageCreateSchema,
  
  // Report schemas
  reportCreateSchema,
  
  // Utility schemas
  searchSchema,
  paginationSchema,
  fileUploadSchema,
  notificationPreferencesSchema,
  objectIdSchema,
  
  // Validation utilities
  validateObjectId,
  validateRequestBody,
  validateQueryParams
}
