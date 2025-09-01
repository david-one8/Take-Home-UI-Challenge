# 📚 Book Finder

> Discover your next great read from millions of books worldwide

A modern, responsive web application built with React and TypeScript that allows users to search and explore books using the Open Library API. Features a clean, intuitive interface with detailed book information and elegant animations.

## ✨ Features

- **🔍 Smart Search** - Search books by title with real-time results
- **📖 Rich Book Details** - View comprehensive information including covers, authors, and publication years
- **🎨 Modern UI** - Clean, responsive design with smooth animations
- **⚡ Fast Performance** - Optimized with React Query for efficient data fetching
- **📱 Mobile Friendly** - Fully responsive across all devices
- **🌟 Interactive Cards** - Hover effects and detailed book previews

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/david-one8/Take-Home-UI-Challenge.git
   cd Take-Home-UI-Challenge
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🛠️ Built With

### Core Technologies
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling

### UI Components
- **Radix UI** - Accessible component primitives
- **Shadcn/ui** - Beautiful, customizable components
- **Lucide React** - Modern icon library

### State Management & Data
- **TanStack Query** - Powerful data synchronization
- **React Hook Form** - Performant forms with validation
- **Zod** - TypeScript-first schema validation

### Routing & Navigation
- **React Router DOM** - Declarative routing

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── BookCard.tsx    # Individual book display
│   ├── BookGrid.tsx    # Books grid layout
│   ├── SearchBar.tsx   # Search functionality
│   └── BookDetailsDialog.tsx
├── hooks/              # Custom React hooks
│   └── useBookSearch.ts # Book search logic
├── pages/              # Application pages
│   ├── Index.tsx       # Main page
│   └── NotFound.tsx    # 404 page
├── lib/                # Utility functions
└── assets/             # Static assets
```

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run build:dev` | Build for development |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🌐 API Integration

This application integrates with the **Open Library API** to fetch book data:

- **Search Endpoint**: `https://openlibrary.org/search.json`
- **Cover Images**: `https://covers.openlibrary.org/b/id/{cover_id}-M.jpg`
- **Rate Limiting**: Respectful API usage with proper error handling

## 🎨 Design Features

- **Gradient Backgrounds** - Beautiful color transitions
- **Smooth Animations** - Fade-in and slide-up effects
- **Hover Interactions** - Enhanced user experience
- **Responsive Grid** - Adaptive layout for all screen sizes
- **Loading States** - Skeleton loaders and progress indicators

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.ts` - Tailwind CSS customization
- `tsconfig.json` - TypeScript configuration
- `components.json` - Shadcn/ui configuration

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  <p>Built with ❤️ by David using React & TypeScript</p>
  <p>Powered by Open Library API</p>
</div>