import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FlatCards() {
  return (
    <View>
     <Text style={styles.heading}>FlatCards</Text>
    <View style={styles.container}>
      <View style={[styles.box, styles.boxOne]}>
        <Text>Blue</Text>
      </View>
      <View style={[styles.box, styles.boxTwo]}>
        <Text>Green</Text>
      </View>
      <View style={[styles.box, styles.boxThree]}>
        <Text>Yellow</Text>
      </View>
      
    </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 10,
        padding: 10,
        color: 'white'
    },
    box: {
        width: 100,
        height: 100,
        margin: 10,
        borderRadius: 10,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    boxOne: {
        backgroundColor: 'blue',
    },
    boxTwo: {
        backgroundColor: 'green',
    },
    boxThree: {
        backgroundColor: 'yellow',
    },
})