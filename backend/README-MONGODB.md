# MindDo Backend - MongoDB Setup Guide

## 🚀 Complete MongoDB Integration

This guide covers the complete MongoDB setup for the MindDo social network backend, including schema design, connection configuration, and deployment options.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Database Schema](#database-schema)
4. [Environment Configuration](#environment-configuration)
5. [Running the Application](#running-the-application)
6. [Database Seeding](#database-seeding)
7. [Development Tools](#development-tools)
8. [Production Deployment](#production-deployment)
9. [Performance Optimization](#performance-optimization)
10. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

- Node.js 18+ 
- Docker and Docker Compose (recommended)
- MongoDB 7.0+ (if running locally)
- Redis 7+ (for caching - optional)

## 📦 Installation

### Option 1: Docker Compose (Recommended)

```bash
# Clone and navigate to backend directory
cd backend

# Copy environment variables
cp env.example .env

# Start all services (MongoDB, Redis, Mongo Express)
docker-compose up -d

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Push schema to database
npm run prisma:push

# Seed database with sample data
npm run prisma:seed

# Start development server
npm run dev
```

### Option 2: Local MongoDB Installation

```bash
# Install MongoDB locally (macOS)
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB service
brew services start mongodb-community@7.0

# Install dependencies
npm install

# Set up environment
cp env.example .env
# Edit .env with your MongoDB connection string

# Generate Prisma client and setup database
npm run prisma:generate
npm run prisma:push
npm run prisma:seed

# Start development server
npm run dev
```

## 🗄️ Database Schema

### Core Models

#### User Model
```javascript
{
  id: ObjectId,
  email: String (unique),
  username: String (unique),
  name: String,
  bio: String,
  avatar: String,
  isVerified: Boolean,
  isActive: Boolean,
  location: String,
  website: String,
  followersCount: Number,
  followingCount: Number,
  postsCount: Number,
  // Privacy settings
  isPrivate: Boolean,
  allowMessages: Boolean,
  showOnline: Boolean,
  // Timestamps
  joinedAt: Date,
  lastActive: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Post Model
```javascript
{
  id: ObjectId,
  content: String,
  images: [String], // Multiple image support
  video: String,
  type: Enum ['TEXT', 'IMAGE', 'VIDEO', 'POLL', 'LINK'],
  visibility: Enum ['PUBLIC', 'FOLLOWERS', 'PRIVATE'],
  // Engagement metrics
  likesCount: Number,
  commentsCount: Number,
  sharesCount: Number,
  viewsCount: Number,
  // Relations
  authorId: ObjectId,
  // Timestamps
  createdAt: Date,
  updatedAt: Date,
  publishedAt: Date
}
```

#### Enhanced Features
- **Nested Comments**: Support for comment replies
- **Direct Messages**: User-to-user messaging system
- **Notifications**: Real-time notification system
- **Hashtags**: Trending hashtag tracking
- **Reports**: Content moderation system

## 🌍 Environment Configuration

Create a `.env` file with the following variables:

```env
# MongoDB Database
DATABASE_URL="mongodb://localhost:27017/minddo"
# For MongoDB Atlas (cloud):
# DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/minddo?retryWrites=true&w=majority"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-here-make-it-long-and-random"
JWT_EXPIRES_IN="7d"

# Server Configuration
PORT=5000
NODE_ENV="development"

# Frontend URL (for CORS)
FRONTEND_URL="http://localhost:3000"

# File Upload Configuration
MAX_FILE_SIZE="10mb"
UPLOAD_PATH="uploads/"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Email Configuration (optional)
SMTP_HOST=""
SMTP_PORT=587
SMTP_USER=""
SMTP_PASS=""
FROM_EMAIL="noreply@minddo.com"

# Redis (optional - for caching)
REDIS_URL="redis://localhost:6379"

# MongoDB Indexes (for performance)
ENABLE_DB_INDEXES=true
```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
# Start MongoDB and Redis with Docker
docker-compose up -d mongodb redis

# Start the application in development mode
npm run dev
```

### Production Mode

```bash
# Build and start all services
docker-compose up -d

# Or start just the app
npm start
```

## 🌱 Database Seeding

The application includes a comprehensive seeding script that creates:

- **5 Demo Users** with realistic profiles
- **6 Sample Posts** with varied content
- **Follow Relationships** between users
- **Likes and Comments** on posts
- **Hashtags** with trending data
- **Notifications** for user interactions
- **Sample Messages** between users

```bash
# Seed the database
npm run prisma:seed

# Reset database and reseed
npm run db:reset
```

### Demo Login Credentials
```
Email: demo@minddo.com
Password: password123
```

## 🛠️ Development Tools

### Prisma Studio
Visual database browser and editor:
```bash
npm run prisma:studio
# Opens at http://localhost:5555
```

### Mongo Express
Web-based MongoDB administration tool:
```bash
# Included in docker-compose.yml
# Access at http://localhost:8081
# Username: admin
# Password: admin123
```

### API Health Check
```bash
# Check application and database status
curl http://localhost:5000/health

# Get database statistics
curl http://localhost:5000/api/stats
```

## 🚀 Production Deployment

### MongoDB Atlas (Cloud)

1. **Create MongoDB Atlas Account**
   - Sign up at [mongodb.com/atlas](https://mongodb.com/atlas)
   - Create a new cluster
   - Set up database user and IP whitelist

2. **Update Environment Variables**
   ```env
   DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/minddo?retryWrites=true&w=majority"
   NODE_ENV="production"
   ```

3. **Deploy Application**
   ```bash
   # Generate Prisma client for production
   npm run prisma:generate
   
   # Push schema to production database
   npm run prisma:push
   
   # Seed production database (optional)
   npm run prisma:seed
   ```

### Docker Deployment

```bash
# Build production image
docker build -t minddo-backend .

# Run with production environment
docker run -p 5000:5000 --env-file .env.production minddo-backend
```

## ⚡ Performance Optimization

### Database Indexes

The application automatically creates optimized indexes:

```javascript
// User indexes
{ email: 1 } // Unique
{ username: 1 } // Unique  
{ name: "text", username: "text", bio: "text" } // Text search

// Post indexes
{ authorId: 1, createdAt: -1 } // User posts
{ content: "text" } // Content search
{ likesCount: -1 } // Popular posts

// Engagement indexes
{ userId: 1, postId: 1 } // Likes (unique)
{ postId: 1, createdAt: -1 } // Post comments
```

### Caching with Redis

```javascript
// Enable Redis caching in environment
REDIS_URL="redis://localhost:6379"
```

### Query Optimization

- **Pagination**: All list endpoints support pagination
- **Field Selection**: Use Prisma's `select` for specific fields
- **Eager Loading**: Optimized `include` statements
- **Connection Pooling**: Automatic with Prisma

## 🔍 Monitoring and Logging

### Application Metrics

```javascript
// Available endpoints
GET /health - Application health check
GET /api/stats - Database statistics

// Response example
{
  "status": "OK",
  "database": { "status": "connected" },
  "stats": {
    "users": 156,
    "posts": 1240,
    "comments": 892,
    "likes": 5670
  }
}
```

### Database Monitoring

```bash
# Monitor MongoDB performance
mongotop --host localhost:27017

# Database statistics
mongostat --host localhost:27017

# Query profiling (in mongo shell)
db.setProfilingLevel(2)
db.system.profile.find().sort({ts: -1}).limit(5)
```

## 🐛 Troubleshooting

### Common Issues

#### Connection Refused
```bash
# Check if MongoDB is running
docker-compose ps
# or
brew services list | grep mongodb
```

#### Schema Sync Issues
```bash
# Regenerate Prisma client
npm run prisma:generate

# Force push schema
npm run prisma:push --force-reset
```

#### Performance Issues
```bash
# Check slow queries
db.setProfilingLevel(2, { slowms: 100 })
db.system.profile.find().sort({ts: -1}).limit(10)

# Analyze query performance
db.posts.find({authorId: "..."}).explain("executionStats")
```

### Database Backup

```bash
# Backup database
mongodump --host localhost:27017 --db minddo --out ./backup

# Restore database
mongorestore --host localhost:27017 --db minddo ./backup/minddo
```

## 📚 Additional Resources

- [Prisma MongoDB Documentation](https://www.prisma.io/docs/concepts/database-connectors/mongodb)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/administration/production-notes/)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)

## 🤝 Contributing

1. Follow the existing schema patterns
2. Add appropriate indexes for new queries
3. Update validation schemas for new fields
4. Test with the seeded data
5. Update this documentation for new features

## 📄 License

This project is licensed under the MIT License.

---

**🎉 Your MindDo backend is now ready with a complete MongoDB setup!**

For questions or issues, please check the troubleshooting section or create an issue in the repository.
