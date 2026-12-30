import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'

export default class App extends Component {
  render() {
    return (
      <>
     
      <ScrollView>
      
        <View style={styles.container}> 
          <Text style={styles.heading}>Flat Cards</Text>
          <View style={[styles.box, styles.box1]}>
            <Text>Green</Text>
          </View>
          <View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View>
          <View style={[styles.box, styles.box3]}>
            <Text>Blue</Text>
          </View>
        </View>
  
      </ScrollView>

      <View>
        <Text style={styles.heading}>
          Scrollable Cards
        </Text>
        <ScrollView >
          <SafeAreaView>
        <View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View><View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View><View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View><View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View><View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View><View style={[styles.box, styles.box2]}>
            <Text>Yellow</Text>
          </View>
          </SafeAreaView>
          </ScrollView>
      </View>

       </>
      
    )
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#9e6262',

    },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 10,
    marginTop: 20,
  },
  box:{
    width: '30%',
    height: '40%',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    borderRadius: 10,
  },
  box1: {
        backgroundColor: "green",
  },
  box2: {
        backgroundColor: "yellow",
  },
  box3: {
        backgroundColor: "blue",
  }
})