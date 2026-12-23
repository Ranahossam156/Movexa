# Movexa — Movie Explorer App

A cross-platform React Native (CLI + TypeScript) mobile application for exploring movies, viewing rich movie details, searching/filtering, and managing offline-first favorites with full English/Arabic (LTR/RTL) localization and Light/Dark theme support.

---

## Features

### Mandatory Scope

- **Authentication:** Email/password login and sign-up (plus Google Sign-In) powered by Firebase Auth, Zod schema validation, localized error messages, password visibility toggle, persistent sessions, and logout.
- **Home Screen (Movies List):** Featured hero banner and paginated popular movies grid from TMDB with infinite scrolling, pull-to-refresh, and loading/error/empty/retry states.
- **Movie Details:** Auto-advancing image carousel, rating, release date, runtime, language badge, genres, and expandable description.
- **Localization & RTL:** Instant English (`en`) and Arabic (`ar`) switching without restarting the app, persisted language preference, centralized JSON translation files, localized numerals, and full RTL layout mirroring.
- **Responsive & Adaptive Design:** Dynamic typography/spacing scaling, safe-area and keyboard handling, and adaptive 2/3/4-column grids for phones and tablets.

### Bonus Features

- **Search & Filtering:** Debounced title search, Top Searches view, and a Sort & Filter modal (Region, Genre, Release Year, Sort Order).
- **Offline-First Favorites:** Add/remove favorites from movie cards or details, persisted locally in `AsyncStorage` and synced with Cloud Firestore (including an offline pending-operations queue that flushes on reconnect).
- **Cast Section:** Horizontal cast list with profile photos and character names on the Movie Details screen.
- **Theme Switching:** Persistent Light and Dark modes managed via Zustand.

---

## Tech Stack & Libraries

| Category             | Library                                                                                     | Purpose                                                          |
| :------------------- | :------------------------------------------------------------------------------------------ | :--------------------------------------------------------------- |
| **Framework**        | React Native `0.89.1` & TypeScript                                                          | Cross-platform native mobile app                                 |
| **Navigation**       | `@react-navigation/native`, `native-stack`, `bottom-tabs`                                   | Auth stack, main stack, and custom RTL-aware bottom tab bar      |
| **State Management** | `zustand`                                                                                   | Lightweight global stores for Auth, Movies, Favorites, and Theme |
| **Validation**       | `zod`                                                                                       | Type-safe form validation for Login and Sign Up                  |
| **Localization**     | `i18next`, `react-i18next`                                                                  | Centralized translations and live language switching             |
| **Backend & Auth**   | `@react-native-firebase/auth`, `firestore`, `google-signin`                                 | Authentication, session persistence, and cloud favorites sync    |
| **Storage**          | `@react-native-async-storage/async-storage`                                                 | Persisting language, theme, and offline favorites cache          |
| **UI & Assets**      | `react-native-svg`, `@react-native-vector-icons/ionicons`, `react-native-safe-area-context` | Vector icons, SVG assets, gradients, and safe area insets        |
| **Config**           | `react-native-dotenv`                                                                       | Injecting environment variables safely                           |

---

## Architecture & Project Structure

The project follows a **feature-based modular architecture** with a clear separation between app bootstrap, core infrastructure, feature domains, and shared UI/hooks:

```text
src/
├── app/
│   ├── App.tsx                 # Root providers (SafeArea, i18n, Google Sign-In config)
│   └── navigation/             # RootNavigator, MainTabNavigator, BottomTabBar, route types
├── assets/
│   └── images/                 # SVG logos and form icons
├── core/
│   ├── api/                    # Generic fetch-based apiClient & ApiError
│   ├── config/                 # Environment config & TMDB image URL helper
│   ├── i18n/                   # i18next setup, number formatters, en.json & ar.json
│   ├── storage/                # AsyncStorage wrapper & storage key constants
│   └── theme/                  # Dark/light palettes, spacing, typography, useThemeStore
├── features/
│   ├── auth/                   # Firebase/Google auth API, Zod schemas, forms, screens, store
│   ├── favorites/              # Firestore sync API, local storage service, store, toggle hook
│   ├── movies/                 # TMDB API, HomeScreen, MovieDetailsScreen, carousel, cast
│   ├── profile/                # ProfileScreen, theme/language segmented controls
│   └── search/                 # Debounced search hook, SearchScreen, SortFilterModal
├── shared/
│   ├── components/             # Reusable AppText, CustomButton, StateView
│   └── hooks/                  # useRTL, useResponsive, useTheme, useLocalizedNumber
└── types/                      # TypeScript declarations for @env and *.svg
```

---

## Prerequisites

- **Node.js** `>= 22.11.0`
- **Watchman** (macOS)
- **Xcode** & **CocoaPods** (for iOS)
- **Android Studio** & **Android SDK / JDK** (for Android)
- A **TMDB API Read Access Token** ([TMDB Docs](https://developer.themoviedb.org/docs/getting-started))
- A **Firebase project** with Authentication (Email/Password & Google) and Firestore enabled

---

## Environment Configuration

1. Create a `.env` file in the root directory (do **not** commit this file):
   ```env
   TMDB_READ_ACCESS_TOKEN=your_tmdb_v4_read_access_token_here
   GOOGLE_WEB_CLIENT_ID=your_google_web_client_id_here
   ```
2. Add your Firebase native configuration files:
   - **Android:** Place `google-services.json` in `android/app/google-services.json`
   - **iOS:** Place `GoogleService-Info.plist` in `ios/Movexa/GoogleService-Info.plist`

---

## Setup & Running the App

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd Movexa
npm install
```

### 2. Install iOS Pods (macOS only)

```bash
cd ios
bundle exec pod install
cd ..
```

### 3. Start Metro Bundler

```bash
npm start
```

### 4. Run on Android or iOS

```bash
# Android
npm run android

# iOS
npm run ios
```

### Useful Scripts

- `npm run lint` — Run ESLint across the codebase
- `npm test` — Run Jest test suite

---

## Known Limitations

- **Live RTL Switching:** To allow instant Arabic/English switching without forcing an app restart, native `I18nManager.forceRTL` is disabled and RTL mirroring is handled dynamically via the `useRTL` hook.
- **Firebase & Google Sign-In Setup:** Running authentication requires valid Firebase config files (`google-services.json` / `GoogleService-Info.plist`) and SHA-1 fingerprint registration in Firebase Console for Android Google Sign-In.
- **TMDB Image Caching:** Offline favorites cache movie metadata, image paths, and cast details locally, while remote poster/backdrop images rely on the OS HTTP image cache when offline.
