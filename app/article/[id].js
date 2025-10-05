// app/article/[id].js
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { useNews } from '../contexts/NewsContext';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams();
  const { state } = useNews();
  const article = state.articles.find((a) => String(a.id) === String(id));

  if (!article) {
    return (
      <View style={styles.empty}>
        <Text>Loading article…</Text>
      </View>
    );
  }

  const sourceLabel =
    typeof article.source === 'string'
      ? article.source
      : article?.source?.name ?? 'Unknown';

  return (
    <ScrollView style={styles.container}>
      {article.urlToImage ? <Image source={{ uri: article.urlToImage }} style={styles.image} /> : null}
      <View style={styles.content}>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.meta}>
          {sourceLabel} • {new Date(article.publishedAt).toLocaleString()}
        </Text>
        {article.description ? <Text style={styles.desc}>{article.description}</Text> : null}
        {article.content ? <Text style={styles.contentText}>{article.content}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 220 },
  content: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  meta: { color: '#666', marginBottom: 12 },
  desc: { fontSize: 16, lineHeight: 22, marginBottom: 10 },
  contentText: { fontSize: 16, lineHeight: 22 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
