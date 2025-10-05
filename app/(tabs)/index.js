// app/(tabs)/index.js
import React, { useEffect, useState } from 'react';
import { View, ScrollView, RefreshControl, StyleSheet, Text, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { useNews } from '../contexts/NewsContext';
import ArticleCard from '../components/ArticleCard';
import LoadingSpinner from '../components/LoadingSpinner';
import CategorySelector from '../components/CategorySelector';

export default function HomeScreen() {
  const { state, loadArticles, setCategory } = useNews();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { loadArticles(); }, [state.selectedCategory]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadArticles(true);
    setRefreshing(false);
  };

  const handleArticlePress = (a) => {
    router.push({ pathname: '/article/[id]', params: { id: String(a.id) } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Latest News</Text>
          <Text style={styles.subtitle}>From NewsAPI + RSS</Text>
        </View>

        <CategorySelector
          selectedCategory={state.selectedCategory}
          onSelectCategory={setCategory}
        />

        <View style={styles.articlesContainer}>
          {state.loading && state.articles.length === 0 ? (
            <LoadingSpinner />
          ) : (
            state.articles.map((article, idx) => (
              <ArticleCard
                key={article.id || idx}
                article={article}
                onPress={handleArticlePress}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollView: { flex: 1 },
  header: { padding: 20, backgroundColor: 'white' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#666' },
  articlesContainer: { padding: 16 },
});
