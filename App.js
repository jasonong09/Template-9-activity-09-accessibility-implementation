/**
 * Activity 09: Accessibility Implementation
 *
 * Transform your Creative Studio app into an accessible
 * experience that works for everyone!
 *
 * Run: npx expo start
 * Press 'w' for web, 'i' for iOS, or 'a' for Android
 */

import { StatusBar } from 'expo-status-bar';
import GalleryScreen from './screens/GalleryScreen';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <GalleryScreen />
    </>
  );
}
