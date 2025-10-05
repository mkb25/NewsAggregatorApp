
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
//import CategorySelector from '../../components/CategorySelector';
import CategorySelector from '../components/CategorySelector';
// import { useNews } from '../../contexts/NewsContext';
import { useNews } from '../contexts/NewsContext';

export default function CategoriesScreen(){
  const { state, setCategory } = useNews();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Categories</Text></View>
      <CategorySelector selectedCategory={state.selectedCategory} onSelectCategory={setCategory} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container:{flex:1, backgroundColor:'#f5f5f5'}, header:{ padding:20, backgroundColor:'white'}, title:{ fontSize:24, fontWeight:'bold'} });
