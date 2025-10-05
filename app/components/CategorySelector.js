
import React from 'react';

import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const CATEGORIES = [
  { id: 'general', name: 'General', icon: '📰' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'technology', name: 'Tech', icon: '💻' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'health', name: 'Health', icon: '🏥' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
];

export default function CategorySelector({ selectedCategory, onSelectCategory }){
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal:16 }}>
        {CATEGORIES.map(c => (
          <TouchableOpacity key={c.id} style={[styles.pill, selectedCategory===c.id && styles.pillActive]} onPress={()=> onSelectCategory(c.id)}>
            <Text style={[styles.pillText, selectedCategory===c.id && styles.pillTextActive]}>{c.icon} {c.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ container:{ backgroundColor:'#fff', paddingVertical:12, borderBottomWidth:1, borderBottomColor:'#eee' }, pill:{ backgroundColor:'#f2f2f2', paddingHorizontal:14, paddingVertical:8, borderRadius:18, marginRight:10 }, pillActive:{ backgroundColor:'#007AFF' }, pillText:{ color:'#555', fontWeight:'600' }, pillTextActive:{ color:'#fff' } });
