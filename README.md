# TutorHub – Campus Peer Tutoring App

TutorHub is a mobile application designed to help students discover, explore, and book available peer tutoring sessions within their campus.

The application provides a convenient platform where students can find academic assistance, view tutoring session details, manage their bookings, and maintain their profiles.

## Features

### Authentication
- User registration and login.
- Supabase authentication.
- Persistent login sessions.
- Secure logout functionality.

### Explore Sessions
- Browse available peer tutoring sessions.
- Search for tutoring sessions.
- Filter sessions by category.
- View available seats and session schedules.

### Session Details and Booking
- View complete tutoring session information.
- Book available tutoring sessions.
- Prevent duplicate bookings.
- Detect overlapping booking schedules.
- Prevent booking when a session is full.
- Automatically update available seat counts.

### My Bookings
- View personal tutoring bookings.
- Manage existing bookings.
- Cancel reservations.
- Automatically refresh booking information.

### User Profile
- View and update personal information.
- Manage student information.
- Upload and display a profile picture.
- Store profile pictures using Supabase Storage.

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing environment |
| TypeScript | Type-safe programming |
| Supabase | Backend, database, and authentication |
| Supabase Storage | Profile picture storage |
| Zustand | State management |
| TanStack Query | Server-state and data fetching |
| React Navigation | Application navigation |
| AsyncStorage | Persistent authentication storage |
| Expo Image Picker | Selecting profile pictures |

## Project Structure

```text
TutorHub/
├── assets/
├── src/
│   ├── components/
│   ├── config/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── types/
│   └── utils/
├── App.tsx
├── app.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Visual Studio Code
- Expo Go or an Android development environment
- A Supabase project

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/caballerosalimar-hub/IT313_Caballero_SalimarJoy_TutorHub.git   ```

2. Navigate to the project directory:

   ```bash
   cd IT313_Caballero_SalimarJoy_TutorHub
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and configure the following environment variables:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
   EXPO_PUBLIC_SUPABASE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```

5. Start the development server:

   ```bash
   npx expo start
   ```

6. Open the application using Expo Go or a supported development environment.

## Backend Configuration

TutorHub uses Supabase for its backend services.

The project requires the following database tables:

- `profiles` – Stores user profile information.
- `sessions` – Stores available tutoring session information.
- `bookings` – Stores user booking records.

Supabase Row Level Security policies are configured to help protect user data.

A Supabase Storage bucket named `avatars` is used for profile pictures.

## Development and Testing

To check TypeScript files for type errors, run:

```bash
npx tsc --noEmit
```

## Project Information

**Project Name:** TutorHub – Campus Peer Tutoring App

**Project Type:** Mobile Application

**Development Platform:** React Native with Expo

**Backend:** Supabase

**Purpose:** To provide students with an accessible platform for discovering and booking campus peer tutoring sessions.

---

Developed as an academic mobile application project.