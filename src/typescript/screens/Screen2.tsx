import React from 'react'
import { View, StyleSheet } from 'react-native'

export const Screen2 = () => {
  return (
    <View style={styles.container}>

      <View style={styles.content}>

        <View style={styles.topSection}>
          <View>
            <View style={styles.boxPurple}/>
            <View style={styles.boxOrange}/>
          </View>

          <View style={styles.bigTop}/>
        </View>

        <View style={styles.boxCyan}/>

        <View style={styles.bigBottom}/>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:5,
    backgroundColor:'#2C3E50',   
    justifyContent:'center',
    alignItems:'center'
  },

  content:{
    width:200
  },

  topSection:{
    flexDirection:'row'
  },

  boxPurple:{
    width:60,
    height:60,
    backgroundColor:'#5B5BD6',
    borderWidth:4,
    borderColor:'white',
    marginBottom:10
  },

  boxOrange:{
    width:60,
    height:100,
    backgroundColor:'#F2A23A',
    borderWidth:4,
    borderColor:'white'
  },

  bigTop:{
    flex:1,
    height:180,
    backgroundColor:'#2C3E50',
    marginLeft:10
  },

  boxCyan:{
    height:60,
    backgroundColor:'#38B6C1',
    marginVertical:10,
   borderWidth:4,
    borderColor:'white'
  },

  bigBottom:{
    height:180,
    backgroundColor:'#2C3E50'
  }

})
