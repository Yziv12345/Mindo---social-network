const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  try {
    // Clear existing data
    console.log('🗑️ Cleaning existing data...')
    await prisma.report.deleteMany()
    await prisma.postHashtag.deleteMany()
    await prisma.hashtag.deleteMany()
    await prisma.notification.deleteMany()
    await prisma.message.deleteMany()
    await prisma.like.deleteMany()
    await prisma.comment.deleteMany()
    await prisma.follow.deleteMany()
    await prisma.post.deleteMany()
    await prisma.user.deleteMany()

    // Create demo users
    console.log('👥 Creating demo users...')
    const hashedPassword = await bcrypt.hash('password123', 12)
    
    const users = await Promise.all([
      prisma.user.create({
        data: {
          email: 'demo@minddo.com',
          name: 'Demo User',
          username: 'demo',
          password: hashedPassword,
          bio: 'Welcome to MindDo! 🎉 This is a sample post to demonstrate the new layout and design patterns we\'ve implemented. The feed is now the main focus with a clean, modern interface.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
          isVerified: true,
          location: 'San Francisco, CA',
          website: 'https://minddo.com',
          followersCount: 1250,
          followingCount: 890,
          postsCount: 42
        }
      }),
      prisma.user.create({
        data: {
          email: 'sarah@minddo.com',
          name: 'Sarah Johnson',
          username: 'sarah_j',
          password: hashedPassword,
          bio: 'UX Designer passionate about creating meaningful digital experiences ✨',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1a5?w=400&h=400&fit=crop&crop=face',
          isVerified: true,
          location: 'New York, NY',
          followersCount: 892,
          followingCount: 456,
          postsCount: 28
        }
      }),
      prisma.user.create({
        data: {
          email: 'alex@minddo.com',
          name: 'Alex Chen',
          username: 'alexchen',
          password: hashedPassword,
          bio: 'Full-stack developer | Coffee enthusiast ☕ | Building the future one line at a time',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
          location: 'Seattle, WA',
          website: 'https://alexchen.dev',
          followersCount: 634,
          followingCount: 234,
          postsCount: 15
        }
      }),
      prisma.user.create({
        data: {
          email: 'maria@minddo.com',
          name: 'Maria Rodriguez',
          username: 'maria_r',
          password: hashedPassword,
          bio: 'Digital artist & creative director 🎨 Bringing ideas to life through visual storytelling',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
          isVerified: true,
          location: 'Los Angeles, CA',
          followersCount: 2140,
          followingCount: 678,
          postsCount: 67
        }
      }),
      prisma.user.create({
        data: {
          email: 'david@minddo.com',
          name: 'David Kim',
          username: 'davidk',
          password: hashedPassword,
          bio: 'Entrepreneur | Tech enthusiast | Always learning something new 🚀',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
          location: 'Austin, TX',
          followersCount: 445,
          followingCount: 567,
          postsCount: 23
        }
      })
    ])

    console.log(`✅ Created ${users.length} demo users`)

    // Create follow relationships
    console.log('🔗 Creating follow relationships...')
    const follows = await Promise.all([
      prisma.follow.create({
        data: {
          followerId: users[0].id,
          followingId: users[1].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[0].id,
          followingId: users[2].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[1].id,
          followingId: users[0].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[1].id,
          followingId: users[3].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[2].id,
          followingId: users[0].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[3].id,
          followingId: users[0].id
        }
      }),
      prisma.follow.create({
        data: {
          followerId: users[4].id,
          followingId: users[0].id
        }
      })
    ])

    console.log(`✅ Created ${follows.length} follow relationships`)

    // Create hashtags
    console.log('🏷️ Creating hashtags...')
    const hashtags = await Promise.all([
      prisma.hashtag.create({ data: { name: 'webdevelopment', count: 45, trending: true } }),
      prisma.hashtag.create({ data: { name: 'design', count: 38, trending: true } }),
      prisma.hashtag.create({ data: { name: 'ai', count: 67, trending: true } }),
      prisma.hashtag.create({ data: { name: 'startup', count: 23, trending: false } }),
      prisma.hashtag.create({ data: { name: 'tech', count: 89, trending: true } }),
      prisma.hashtag.create({ data: { name: 'minddo', count: 156, trending: true } }),
      prisma.hashtag.create({ data: { name: 'socialmedia', count: 34, trending: false } }),
      prisma.hashtag.create({ data: { name: 'creativity', count: 28, trending: false } })
    ])

    console.log(`✅ Created ${hashtags.length} hashtags`)

    // Create demo posts
    console.log('📝 Creating demo posts...')
    const posts = await Promise.all([
      prisma.post.create({
        data: {
          content: 'Welcome to MindDo! 🎉 This is a sample post to demonstrate the new layout and design patterns we\'ve implemented. The feed is now the main focus with a clean, modern interface.',
          authorId: users[0].id,
          type: 'TEXT',
          likesCount: 24,
          commentsCount: 5,
          viewsCount: 156
        }
      }),
      prisma.post.create({
        data: {
          content: 'Just finished designing the new user onboarding flow! The interactive elements and smooth animations make the experience so much more engaging. Can\'t wait to see user feedback! ✨',
          authorId: users[1].id,
          type: 'TEXT',
          likesCount: 18,
          commentsCount: 3,
          viewsCount: 89
        }
      }),
      prisma.post.create({
        data: {
          content: 'Working on some exciting new features for our social platform. The real-time updates and enhanced performance optimizations are game-changers! 🚀',
          authorId: users[2].id,
          type: 'TEXT',
          likesCount: 31,
          commentsCount: 7,
          viewsCount: 203
        }
      }),
      prisma.post.create({
        data: {
          content: 'Creating art in the digital age is so fascinating. The intersection of technology and creativity opens up endless possibilities. What inspires your creative process? 🎨',
          authorId: users[3].id,
          type: 'TEXT',
          likesCount: 42,
          commentsCount: 12,
          viewsCount: 278
        }
      }),
      prisma.post.create({
        data: {
          content: 'The future of social networking is about meaningful connections, not just follower counts. Building authentic communities where ideas can flourish! 💭',
          authorId: users[4].id,
          type: 'TEXT',
          likesCount: 67,
          commentsCount: 15,
          viewsCount: 445
        }
      }),
      prisma.post.create({
        data: {
          content: 'Quick tip for developers: Always prioritize user experience over fancy features. Sometimes the simplest solution is the most elegant one. 💡',
          authorId: users[2].id,
          type: 'TEXT',
          likesCount: 23,
          commentsCount: 4,
          viewsCount: 134
        }
      })
    ])

    console.log(`✅ Created ${posts.length} demo posts`)

    // Create post-hashtag relationships
    console.log('🔗 Linking posts with hashtags...')
    await Promise.all([
      prisma.postHashtag.create({ data: { postId: posts[0].id, hashtagId: hashtags[5].id } }), // minddo
      prisma.postHashtag.create({ data: { postId: posts[0].id, hashtagId: hashtags[6].id } }), // socialmedia
      prisma.postHashtag.create({ data: { postId: posts[1].id, hashtagId: hashtags[1].id } }), // design
      prisma.postHashtag.create({ data: { postId: posts[2].id, hashtagId: hashtags[0].id } }), // webdevelopment
      prisma.postHashtag.create({ data: { postId: posts[2].id, hashtagId: hashtags[4].id } }), // tech
      prisma.postHashtag.create({ data: { postId: posts[3].id, hashtagId: hashtags[1].id } }), // design
      prisma.postHashtag.create({ data: { postId: posts[3].id, hashtagId: hashtags[7].id } }), // creativity
      prisma.postHashtag.create({ data: { postId: posts[4].id, hashtagId: hashtags[3].id } }), // startup
      prisma.postHashtag.create({ data: { postId: posts[5].id, hashtagId: hashtags[0].id } }), // webdevelopment
    ])

    // Create likes
    console.log('❤️ Creating likes...')
    const likes = await Promise.all([
      prisma.like.create({ data: { userId: users[1].id, postId: posts[0].id } }),
      prisma.like.create({ data: { userId: users[2].id, postId: posts[0].id } }),
      prisma.like.create({ data: { userId: users[3].id, postId: posts[0].id } }),
      prisma.like.create({ data: { userId: users[0].id, postId: posts[1].id } }),
      prisma.like.create({ data: { userId: users[2].id, postId: posts[1].id } }),
      prisma.like.create({ data: { userId: users[0].id, postId: posts[2].id } }),
      prisma.like.create({ data: { userId: users[1].id, postId: posts[2].id } }),
      prisma.like.create({ data: { userId: users[4].id, postId: posts[2].id } }),
      prisma.like.create({ data: { userId: users[0].id, postId: posts[3].id } }),
      prisma.like.create({ data: { userId: users[1].id, postId: posts[3].id } }),
      prisma.like.create({ data: { userId: users[2].id, postId: posts[3].id } }),
      prisma.like.create({ data: { userId: users[4].id, postId: posts[3].id } })
    ])

    console.log(`✅ Created ${likes.length} likes`)

    // Create comments
    console.log('💬 Creating comments...')
    const comments = await Promise.all([
      prisma.comment.create({
        data: {
          content: 'Love the new design! The user experience is so smooth and intuitive.',
          userId: users[1].id,
          postId: posts[0].id,
          likesCount: 3
        }
      }),
      prisma.comment.create({
        data: {
          content: 'This looks amazing! Can\'t wait to explore all the features.',
          userId: users[2].id,
          postId: posts[0].id,
          likesCount: 5
        }
      }),
      prisma.comment.create({
        data: {
          content: 'Great work on the onboarding flow! The animations are perfect.',
          userId: users[0].id,
          postId: posts[1].id,
          likesCount: 2
        }
      }),
      prisma.comment.create({
        data: {
          content: 'Excited to see these new features in action! 🔥',
          userId: users[1].id,
          postId: posts[2].id,
          likesCount: 4
        }
      }),
      prisma.comment.create({
        data: {
          content: 'I find inspiration in everyday moments and human connections. What about you?',
          userId: users[0].id,
          postId: posts[3].id,
          likesCount: 7
        }
      }),
      prisma.comment.create({
        data: {
          content: 'So true! Authentic connections are what make social media meaningful.',
          userId: users[1].id,
          postId: posts[4].id,
          likesCount: 8
        }
      })
    ])

    console.log(`✅ Created ${comments.length} comments`)

    // Create notifications
    console.log('🔔 Creating notifications...')
    const notifications = await Promise.all([
      prisma.notification.create({
        data: {
          type: 'LIKE',
          title: 'New Like',
          content: 'Sarah Johnson liked your post',
          userId: users[0].id,
          postId: posts[0].id,
          fromUserId: users[1].id
        }
      }),
      prisma.notification.create({
        data: {
          type: 'COMMENT',
          title: 'New Comment',
          content: 'Alex Chen commented on your post',
          userId: users[0].id,
          postId: posts[0].id,
          fromUserId: users[2].id
        }
      }),
      prisma.notification.create({
        data: {
          type: 'FOLLOW',
          title: 'New Follower',
          content: 'David Kim started following you',
          userId: users[0].id,
          fromUserId: users[4].id
        }
      })
    ])

    console.log(`✅ Created ${notifications.length} notifications`)

    // Create sample messages
    console.log('💌 Creating sample messages...')
    const messages = await Promise.all([
      prisma.message.create({
        data: {
          content: 'Hey! Love your latest post about the new design patterns. Would love to collaborate sometime!',
          senderId: users[1].id,
          receiverId: users[0].id,
          type: 'TEXT'
        }
      }),
      prisma.message.create({
        data: {
          content: 'Thanks for the feedback on the onboarding flow! Your insights were really valuable.',
          senderId: users[0].id,
          receiverId: users[1].id,
          type: 'TEXT',
          isRead: true
        }
      })
    ])

    console.log(`✅ Created ${messages.length} messages`)

    console.log('\n🎉 Database seeding completed successfully!')
    console.log('\n📊 Summary:')
    console.log(`👥 Users: ${users.length}`)
    console.log(`📝 Posts: ${posts.length}`)
    console.log(`❤️ Likes: ${likes.length}`)
    console.log(`💬 Comments: ${comments.length}`)
    console.log(`🔗 Follows: ${follows.length}`)
    console.log(`🏷️ Hashtags: ${hashtags.length}`)
    console.log(`🔔 Notifications: ${notifications.length}`)
    console.log(`💌 Messages: ${messages.length}`)
    
    console.log('\n🔑 Demo Login Credentials:')
    console.log('Email: demo@minddo.com')
    console.log('Password: password123')
    
  } catch (error) {
    console.error('❌ Error during seeding:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
