# CareFlow OS — Mobile App

React Native (Expo) mobile client for the CareFlow OS healthcare platform.

## Screens

| Screen | Description |
|--------|-------------|
| **Login** | Phone + OTP authentication |
| **Symptom Input** | Text-based symptom entry with quick-add chips |
| **Triage Result** | Urgency badge, recommendations, suggested specialty |
| **Clinic Finder** | Searchable clinic list with ratings and specialties |
| **Health Profile** | Patient info, QR placeholder, medical history, logout |

## Architecture

```
src/
├── api/            # Axios client + endpoint modules (auth, triage, clinics, healthRecords)
├── components/     # Reusable UI (Button, Input, Card, UrgencyBadge, ClinicCard)
├── context/        # React Context providers (AuthContext, TriageContext)
├── navigation/     # React Navigation (stack + bottom tabs)
├── screens/        # Screen components organized by feature
├── theme/          # Colors, spacing, typography tokens
└── types/          # TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
npm install

# Configure API URL
cp .env.example .env
# Edit EXPO_PUBLIC_API_URL to point to your backend

# Start development
npx expo start
```

## API Integration

The app connects to the CareFlow OS NestJS backend. All API calls go through `src/api/client.ts` which handles:
- JWT Bearer token injection via SecureStore
- Automatic token refresh on 401 responses
- Configurable base URL via `EXPO_PUBLIC_API_URL`

## State Management

Uses React Context for state:
- **AuthContext** — user session, OTP flow, token storage (SecureStore)
- **TriageContext** — symptom analysis state and results

## Key Dependencies

- `expo` — React Native framework
- `@react-navigation/native` — Navigation (stack + bottom tabs)
- `axios` — HTTP client
- `expo-secure-store` — Encrypted token storage
- `react-native-safe-area-context` — Safe area handling
