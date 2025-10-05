
import React from 'react';
import { SafeAreaView, FlatList, StyleSheet, View, Text } from 'react-native';
import { useBookmarks } from '../contexts/BookmarkContext';
import ArticleCard from '../components/ArticleCard';
import LoadingSpinner from '../components/LoadingSpinner';
//import useBoo

export default function BookmarksScreen() {
 const { bookmarks, loading } = useBookmarks();

  if (loading) return <LoadingSpinner text="Loading bookmarks..." />;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList data={bookmarks}  keyExtractor={(i)=>i.id} renderItem={({item})=> <ArticleCard article={item} />} contentContainerStyle={styles.content} ListEmptyComponent={<View style={styles.empty}><Text>No bookmarks yet</Text></View>} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container:{flex:1, backgroundColor:'#f5f5f5'}, content:{ padding:16 }, empty:{ alignItems:'center', padding:40 } });
