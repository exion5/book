# Book Tracker MVP

A mobile-first book tracking web application built with React, TypeScript, and Vite.

## Features

- **Library Management**: Track books across three reading lists (Want to Read, Currently Reading, Finished)
- **Book Search**: Search for books using the Google Books API
- **Reading Progress**: Track current page and reading percentage
- **Ratings & Reviews**: Rate books (1-5 stars) and write personal reviews
- **Persistent Storage**: All data saved locally in browser storage

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management with localStorage persistence
- **Google Books API** - Book search and metadata

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PhoneWrapper.tsx
│   ├── StatusBar.tsx
│   └── BottomNavigation.tsx
├── pages/              # Screen components
│   ├── Library.tsx     # Main library view
│   ├── Search.tsx      # Book search interface
│   └── BookDetail.tsx  # Individual book details
├── services/           # API integrations
│   └── bookApi.ts      # Google Books API service
├── store/             # State management
│   └── bookStore.ts   # Zustand store with persistence
├── types/             # TypeScript definitions
│   └── book.ts
├── App.tsx            # Router configuration
├── main.tsx          # App entry point
└── index.css         # Global styles & design tokens

mockups/               # Original HTML mockups
├── book_tracker_library_screen.html
├── book_tracker_search_screen.html
└── book_tracker_detail_screen.html
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Google Books API Key (Optional)

The app uses mock data in development by default. For production or to search real books:

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project or select existing
3. Enable "Books API"
4. Create credentials (API Key)
5. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
6. Add your API key to `.env`:
   ```
   VITE_GOOGLE_BOOKS_API_KEY=your_actual_api_key_here
   ```
7. Restart the dev server

**Without an API key:** The app uses 8 pre-loaded mock books for testing.

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at: **http://localhost:5173/**

### Test on Mobile Device

To test on your phone:

```bash
npm run dev -- --host
```

Then access from your phone at: **http://YOUR_LOCAL_IP:5173/**

Make sure your phone and computer are on the same WiFi network!

### Build

Build for production:

```bash
npm run build
```

### Type Checking

Run TypeScript compiler without emitting files:

```bash
npm run lint
```

## User Flows

### 1. Search for Books
- Navigate to Search tab
- Type book title/author in search bar
- Tap "+" button on any result to add to library
- Choose reading status (Want to Read, Currently Reading, Finished)

### 2. View Library
- Library tab shows all books organized by status
- Filter books using chips (All, Reading, Want to read, Finished)
- Currently reading book shown in featured card
- Tap any book to view details

### 3. Book Details
- View book metadata (pages, publisher, genre, year)
- Change reading status via selector
- Rate book by tapping stars
- View/edit personal review
- Share book (placeholder UI)

## Design System

The app uses a mobile-first design with:
- **Phone viewport**: 375×812px (iPhone X/11/12/13 dimensions)
- **Color system**: CSS variables for consistent theming
- **Typography**: System fonts (-apple-system, etc.)
- **Component patterns**: Extracted from HTML mockups

## State Management

Books are stored using Zustand with automatic localStorage persistence:

```typescript
interface UserBook {
  id: string
  title: string
  authors: string[]
  status: 'want' | 'reading' | 'finished'
  rating?: number
  review?: string
  currentPage?: number
  finishedDate?: string
  addedDate: string
  // ... more fields
}
```

## API Integration

Search powered by Google Books API (no API key required for basic usage):
- Search endpoint: `/volumes?q={query}`
- Book details: `/volumes/{volumeId}`

## Future Enhancements

- Add authentication for multi-device sync
- Implement review editing functionality
- Add book recommendations
- Reading statistics and insights
- Social features (share reviews, friend libraries)
- Import/export library data
- Goodreads integration

## License

Private project - All rights reserved
