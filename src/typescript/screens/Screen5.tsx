import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen5 = () => {
  return (
    <View style={styles.container}>

      <View style={styles.bigBox}>

        <View style={styles.barPurple}/>
        <View style={styles.barOrange}/>
        <View style={styles.barCyan}/>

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
    flexDirection:'row',
    justifyContent:'space-evenly',
    alignItems:'center'
  },

  barPurple:{
    width:60,
    height:420,
    backgroundColor:'#5B5BD6',
    borderWidth:4,
    borderColor:'white'
  },

  barOrange:{
    width:60,
    height:420,
    backgroundColor:'#F2A23A',
    borderWidth:4,
    borderColor:'white'
  },

  barCyan:{
    width:60,
    height:420,
    backgroundColor:'#38B6C1',
    borderWidth:4,
    borderColor:'white'
  }

})
