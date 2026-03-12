# MindDo - Social Network

A modern social network separated into independent backend and frontend repositories.

## 🏗️ **Architecture**

This project is split into two separate repositories:

### 🚀 **Backend Repository** (`/backend/`)
- **Framework**: Express.js with Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens
- **API**: RESTful endpoints
- **Security**: Helmet, CORS, Rate limiting

### 🎨 **Frontend Repository** (`/frontend/`)
- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context API
- **HTTP**: Axios with interceptors

## 📁 **Project Structure**

```
minddo/
├── backend/           # Backend API server
│   ├── routes/       # API route handlers
│   ├── prisma/       # Database schema
│   ├── server.js     # Express server
│   └── package.json  # Backend dependencies
├── frontend/         # Frontend Next.js app
│   ├── src/         # React components
│   ├── app/         # Next.js pages
│   └── package.json # Frontend dependencies
└── README.md        # This file
```

## 🚀 **Quick Start**

### Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Configure your database URL and JWT secret
npm run prisma:generate
npm run prisma:push
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
# Create .env.local with NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

## 🔗 **Communication**

- Frontend communicates with backend via HTTP API
- JWT tokens for authentication
- CORS configured for cross-origin requests
- Automatic token refresh and error handling

## 📋 **Features**

- 🔐 **Authentication** - User registration and login
- 📝 **Posts** - Create, view, like, and comment on posts
- 👥 **User Discovery** - Explore and follow other users
- 💬 **Real-time Interactions** - Like posts and add comments
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Clean and intuitive interface

## 🚀 **Deployment**

### Backend Deployment Options:
- **Docker**: `docker-compose up`
- **Vercel**: Serverless functions
- **Railway/Heroku**: Container deployment
- **AWS/GCP**: Container services

### Frontend Deployment Options:
- **Vercel**: Automatic Next.js deployment
- **Netlify**: Static site deployment
- **AWS S3**: Static hosting
- **Docker**: Container deployment

## 📖 **Documentation**

- **Backend**: See `/backend/README.md`
- **Frontend**: See `/frontend/README.md`

## 🔧 **Development**

Each repository can be developed and deployed independently:

1. **Backend**: API server with database
2. **Frontend**: React application with UI
3. **Communication**: HTTP API between them

## 📄 **License**

MIT License
