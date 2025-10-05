
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
export default function LoadingSpinner({ text='Loading...' }){
  return (
    <View style={styles.container}><ActivityIndicator size="large" color="#007AFF" /><Text style={styles.text}>{text}</Text></View>
  );
}
const styles = StyleSheet.create({ container:{ padding:24, alignItems:'center' }, text:{ marginTop:8, color:'#666' } });
