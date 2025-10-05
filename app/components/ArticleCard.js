// components/ArticleCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBookmarks } from '../contexts/BookmarkContext';

export default function ArticleCard({ article, onPress }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(article?.id);

  const sourceLabel =
    typeof article?.source === 'string'
      ? article.source
      : article?.source?.name ?? 'Unknown';

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress?.(article)}>
      {article?.urlToImage ? (
        <Image source={{ uri: article.urlToImage }} style={styles.image} />
      ) : null}
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.source}>{sourceLabel}</Text>
          <TouchableOpacity onPress={() => toggleBookmark(article)}>
            <Ionicons
              name={bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={bookmarked ? '#007AFF' : '#666'}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.title} numberOfLines={3}>{article?.title ?? ''}</Text>
        {article?.description ? (
          <Text style={styles.desc} numberOfLines={2}>{article.description}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 16, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  image: { width: '100%', height: 180 },
  body: { padding: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  source: { fontSize: 12, color: '#007AFF', fontWeight: '600' },
  title: { fontSize: 16, fontWeight: '700', marginVertical: 6 },
  desc: { color: '#555' },
});
