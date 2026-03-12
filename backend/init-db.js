// MongoDB initialization script
// This file is executed when the MongoDB container starts for the first time

// Switch to the minddo database
db = db.getSiblingDB('minddo');

// Create collections with validation schemas
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'username', 'password'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        },
        username: {
          bsonType: 'string',
          minLength: 3,
          maxLength: 20
        },
        password: {
          bsonType: 'string',
          minLength: 6
        },
        isVerified: {
          bsonType: 'bool'
        },
        isActive: {
          bsonType: 'bool'
        }
      }
    }
  }
});

// Create indexes for better performance
print('Creating indexes for better performance...');

// User indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ username: 1 }, { unique: true });
db.users.createIndex({ isActive: 1 });
db.users.createIndex({ createdAt: -1 });
db.users.createIndex({ lastActive: -1 });

// Text search index for users
db.users.createIndex({ 
  name: 'text', 
  username: 'text', 
  bio: 'text' 
}, { 
  weights: { 
    name: 10, 
    username: 5, 
    bio: 1 
  },
  name: 'user_text_index'
});

// Post indexes
db.posts.createIndex({ authorId: 1 });
db.posts.createIndex({ createdAt: -1 });
db.posts.createIndex({ publishedAt: -1 });
db.posts.createIndex({ type: 1 });
db.posts.createIndex({ visibility: 1 });
db.posts.createIndex({ likesCount: -1 });
db.posts.createIndex({ commentsCount: -1 });

// Compound index for user posts
db.posts.createIndex({ authorId: 1, createdAt: -1 });

// Text search index for posts
db.posts.createIndex({ 
  content: 'text' 
}, { 
  name: 'post_content_text_index'
});

// Comment indexes
db.comments.createIndex({ postId: 1 });
db.comments.createIndex({ userId: 1 });
db.comments.createIndex({ parentId: 1 });
db.comments.createIndex({ createdAt: -1 });

// Compound index for post comments
db.comments.createIndex({ postId: 1, createdAt: -1 });

// Like indexes
db.likes.createIndex({ userId: 1, postId: 1 }, { unique: true });
db.likes.createIndex({ postId: 1 });
db.likes.createIndex({ userId: 1 });
db.likes.createIndex({ createdAt: -1 });

// Follow indexes
db.follows.createIndex({ followerId: 1, followingId: 1 }, { unique: true });
db.follows.createIndex({ followerId: 1 });
db.follows.createIndex({ followingId: 1 });
db.follows.createIndex({ createdAt: -1 });

// Message indexes
db.messages.createIndex({ senderId: 1 });
db.messages.createIndex({ receiverId: 1 });
db.messages.createIndex({ createdAt: -1 });
db.messages.createIndex({ isRead: 1 });

// Compound index for conversations
db.messages.createIndex({ 
  senderId: 1, 
  receiverId: 1, 
  createdAt: -1 
});

// Notification indexes
db.notifications.createIndex({ userId: 1 });
db.notifications.createIndex({ isRead: 1 });
db.notifications.createIndex({ createdAt: -1 });
db.notifications.createIndex({ type: 1 });

// Compound index for user notifications
db.notifications.createIndex({ 
  userId: 1, 
  createdAt: -1 
});

// Hashtag indexes
db.hashtags.createIndex({ name: 1 }, { unique: true });
db.hashtags.createIndex({ count: -1 });
db.hashtags.createIndex({ trending: 1 });
db.hashtags.createIndex({ createdAt: -1 });

// PostHashtag indexes
db.post_hashtags.createIndex({ postId: 1, hashtagId: 1 }, { unique: true });
db.post_hashtags.createIndex({ postId: 1 });
db.post_hashtags.createIndex({ hashtagId: 1 });

// Report indexes
db.reports.createIndex({ reportedById: 1 });
db.reports.createIndex({ status: 1 });
db.reports.createIndex({ reason: 1 });
db.reports.createIndex({ createdAt: -1 });
db.reports.createIndex({ reportedUserId: 1 });
db.reports.createIndex({ reportedPostId: 1 });
db.reports.createIndex({ reportedCommentId: 1 });

print('✅ Database initialization completed successfully!');
print('📊 Created collections with validation schemas');
print('🚀 Created performance indexes');
print('💾 Database is ready for MindDo social network!');