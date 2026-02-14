import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen6 = () => {
  return (
    <View style={styles.container}>

      <View style={styles.bigBox}>

        <View style={styles.boxPurple}/>
        <View style={styles.boxOrange}/>
        <View style={styles.boxCyan}/>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#E6E6E6',
    justifyContent:'center',
    alignItems:'center'
  },

  bigBox:{
    width:300,
    height:500,
    backgroundColor:'#2C3E50',
    justifyContent:'space-evenly',
    alignItems:'center'
  },

  boxPurple:{
    width:260,
    height:90,
    backgroundColor:'#5B5BD6'
  },

  boxOrange:{
    width:260,
    height:90,
    backgroundColor:'#F2A23A'
  },

  boxCyan:{
    width:260,
    height:180,
    backgroundColor:'#38B6C1'
  }

})
