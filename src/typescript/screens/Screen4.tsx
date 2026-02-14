import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen4 = () => {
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
    position:'relative'
  },

  // 🟣 Arriba izquierda
  boxPurple:{
    width:60,
    height:60,
    backgroundColor:'#5B5BD6',
    borderWidth:4,
    borderColor:'white',
    position:'absolute',
    top:20,
    left:20
  },

  // 🟠 Centro
  boxOrange:{
    width:60,
    height:60,
    backgroundColor:'#F2A23A',
    borderWidth:4,
    borderColor:'white',
    position:'absolute',
    alignSelf:'center',
    top:220
  },

  // 🔵 Abajo derecha
  boxCyan:{
    width:60,
    height:60,
    backgroundColor:'#38B6C1',
    borderWidth:4,
    borderColor:'white',
    position:'absolute',
    bottom:20,
    right:20
  }

})
