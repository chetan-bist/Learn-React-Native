import { StyleSheet, Text, View ,Image, Pressable} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Hello React Native Developer</Text>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1748382018115-cdcecf7b4b43?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D' }}
              style={{ width: 200, height: 300 }}
            />

        <Pressable style={styles.button}>
        <Text style={styles.btnText}>Press Me</Text>
        </Pressable>
    </SafeAreaView>
  )
}


export default App

const styles = StyleSheet.create({
  container:{
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    padding:20,
    gap:10
  },
  text:{
    color:"black",
    fontSize:20,
    fontWeight:"bold"
  },
  button:{
    width:120,
    padding:10,
    backgroundColor:"#666",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:50,
    marginTop:16
  },
  btnText:{
    color:"white",
    fontWeight:"bold"
  }
})

