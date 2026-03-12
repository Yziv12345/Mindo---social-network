# MindDo Frontend

A modern social network frontend built with Next.js, React, and TypeScript.

## Features

- 🔐 **Authentication** - User registration and login
- 📝 **Posts** - Create, view, like, and comment on posts
- 👥 **User Discovery** - Explore and follow other users
- 💬 **Real-time Interactions** - Like posts and add comments
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Clean and intuitive interface

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context
- **HTTP Client**: Axios
- **Authentication**: JWT with cookies

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running (see backend repository)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/              # Next.js app directory
│   ├── auth/        # Authentication pages
│   ├── explore/     # User discovery
│   ├── profile/     # User profile
│   └── page.tsx     # Home page
├── components/      # Reusable UI components
├── contexts/        # React contexts
├── lib/            # Utility functions
└── types/          # TypeScript definitions
```

## API Integration

The frontend communicates with the backend API through:

- **Authentication**: JWT tokens stored in cookies
- **API Client**: Axios with interceptors
- **Error Handling**: Automatic token refresh and logout

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm start
```

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Structure
- **Components**: Reusable UI components
- **Contexts**: Global state management
- **API**: Backend communication
- **Types**: TypeScript definitions

## Features

### Authentication
- User registration and login
- JWT token management
- Automatic token refresh
- Protected routes

### Social Features
- Create and view posts
- Like and comment on posts
- Follow other users
- User discovery

### UI/UX
- Responsive design
- Loading states
- Error handling
- Modern interface

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT
