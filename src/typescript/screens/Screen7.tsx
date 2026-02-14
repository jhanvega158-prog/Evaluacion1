import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen7 = () => {
  return (
    <View style={styles.container}>

      <View style={styles.bigBox}>

        <View style={styles.innerBox}>

          <View style={styles.boxPurple}/>
          <View style={styles.boxOrange}/>
          <View style={styles.boxCyan}/>

        </View>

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
    justifyContent:'center',
    alignItems:'center'
  },

  innerBox:{
    width:80,
    padding:5,
    backgroundColor:'white'
  },

  boxPurple:{
    height:60,
    backgroundColor:'#5B5BD6',
    marginBottom:5
  },

  boxOrange:{
    height:60,
    backgroundColor:'#F2A23A',
    marginBottom:5
  },

  boxCyan:{
    height:60,
    backgroundColor:'#38B6C1'
  }

})
