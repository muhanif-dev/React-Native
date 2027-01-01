import { Text, StyleSheet, View, ScrollView } from 'react-native'
import React, { Component } from 'react'

export default class ScrollableCards extends Component {
  render() {
    return (
      <View>
        <Text style={styles.heading}>ScrollableCards</Text>
        <ScrollView horizontal= {true}>
            <View style={styles.container}>

            <View style={[styles.box, styles.boxOne]}>
                <Text>
                    Tap
                </Text>
            </View>
            <View style={[styles.box, styles.boxTwo]}>
                <Text>
                    At
                </Text>
            </View>
            <View style={[styles.box, styles.boxThree]}>
                <Text>
                    Me
                </Text>
            </View>
            <View style={[styles.box, styles.boxFour]}>
                <Text>
                    More...
                </Text>
            </View>
            <View style={[styles.box, styles.boxFive]}>
                <Text>
                    ...
                </Text>
            </View>
            <View style={[styles.box, styles.boxSix]}>
                <Text>
                    ...
                </Text>
            </View>
            <View style={[styles.box, styles.boxSeven]}>
                <Text>
                    ...
                </Text>
            </View>
            
            </View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row",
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
    boxOne:{
        backgroundColor: 'brown',
    },
    boxTwo:{
        backgroundColor: 'purple',
    },
    boxThree:{
        backgroundColor: 'orange',
    },
    boxFour:{
        backgroundColor: 'blue',
    },
    boxFive:{
        backgroundColor: 'green',
    },
    boxSix:{
        backgroundColor: 'yellow',
    },
    boxSeven:{
        backgroundColor: 'pink',
    },
})