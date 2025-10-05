// app/(tabs)/_layout.js
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { NewsProvider } from '../contexts/NewsContext';
import { BookmarkProvider } from '../contexts/BookmarkContext';
import { SettingsProvider } from '../contexts/SettingsContext';

export default function TabLayout() {
  return (
    <SettingsProvider>
      <BookmarkProvider>
        <NewsProvider>
          <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => (<Ionicons name="home-outline" size={size} color={color} />) }} />
            <Tabs.Screen name="categories" options={{ title: 'Categories', tabBarIcon: ({ color, size }) => (<Ionicons name="grid-outline" size={size} color={color} />) }} />
            <Tabs.Screen name="bookmarks" options={{ title: 'Bookmarks', tabBarIcon: ({ color, size }) => (<Ionicons name="bookmark-outline" size={size} color={color} />) }} />
            <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color, size }) => (<Ionicons name="settings-outline" size={size} color={color} />) }} />
          </Tabs>
        </NewsProvider>
      </BookmarkProvider>
    </SettingsProvider>
  );
}
