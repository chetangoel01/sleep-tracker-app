# Project TODOs

## General
- [ ] Implement state management (Context API, Redux, or Zustand) for user data and settings.
- [ ] Add data persistence (AsyncStorage or local database).
- [ ] Implement error handling and loading states for async operations.
- [ ] Centralize colors and theme constants in `constants/theme.ts`.

## Screens

### Home Screen (`app/(tabs)/index.tsx`)
- [ ] Replace hardcoded "USERNAME" with actual user profile data.
- [ ] Fetch and display real sleep statistics (Nights, Avg. Quality, Avg. Time, Backup status).
- [ ] Replace hardcoded "Spending" chart data with actual activity data.
- [ ] Extract inline styles to `StyleSheet`.

### Profile Screen (`app/(tabs)/profile.tsx`)
- [ ] Design and implement the User Profile UI.
- [ ] Add settings configuration (notifications, units, account management).

### Discover Screen (`app/(tabs)/discover.tsx`)
- [ ] Design and implement the Discover UI (articles, tips, or challenges).
- [ ] Implement navigation to detailed content.

### Statistics Screen (`app/(tabs)/statistics.tsx`)
- [ ] Replace `generateDailyData` with actual data fetching logic.
- [ ] Refactor complex chart rendering logic into separate components.
- [ ] Optimize performance for large datasets.
- [ ] Remove inline styles and hardcoded dimensions.

## Testing
- [ ] Add unit tests for utility functions (e.g., date formatting, data transformation).
- [ ] Add snapshot tests for main screens.
