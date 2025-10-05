
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Switch } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
export default function SettingsScreen(){
  const { theme, toggleTheme } = useSettings();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}><Text style={styles.label}>Dark Mode</Text><Switch value={theme==='dark'} onValueChange={toggleTheme} /></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container:{flex:1, padding:20}, row:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingVertical:12 }, label:{ fontSize:16 } });
