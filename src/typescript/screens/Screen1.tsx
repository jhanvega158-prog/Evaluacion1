import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen1 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.boxpurple}/>
      <View style={styles.boxorange}/>
      <View style={styles.boxred}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#2C3E50',
    justifyContent:'center',
    alignItems:'flex-end'
  },
  boxpurple:{
    width:60,
    height:60,
    backgroundColor:'#5B5BD6',
    borderWidth:4,
    borderColor:'white',
    marginBottom:10
  },
  boxorange:{
    width:60,
    height:120,
    backgroundColor:'#F2A23A',
    borderWidth:4,
    borderColor:'white',
    marginBottom:10
  },
  boxred:{
    width:60,
    height:60,
    backgroundColor:'#b30b08',
    borderWidth:4,
    borderColor:'white'
  }
})