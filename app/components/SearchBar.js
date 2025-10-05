
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({ onSearch, placeholder='Search news...' }){
  const [q,setQ]=useState('');
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="#666" />
      <TextInput style={styles.input} value={q} onChangeText={setQ} placeholder={placeholder} onSubmitEditing={()=> onSearch(q)} />
      {q? <TouchableOpacity onPress={()=> setQ('')}><Ionicons name="close-circle" size={18} color="#888" /></TouchableOpacity>: null}
    </View>
  );
}
const styles=StyleSheet.create({ container:{ flexDirection:'row', alignItems:'center', backgroundColor:'#fff', paddingHorizontal:12, paddingVertical:10, borderRadius:10, gap:8, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:6, elevation:2 }, input:{ flex:1 } });
