import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'

export class Cards extends Component {
  render() {
    return (
      <View >
        <Text style={styles.heading}>Flate Cards</Text>
        <ScrollView>
        <View style={styles.container}>
        <View style={[styles.box1, styles.box]} >
          <Text style= {styles.text}>
            green
          </Text>
        </View>
        <View style={[styles.box2, styles.box]}>
          <Text style= {styles.text}>
            Red
          </Text>
          </View>
        <View style={[styles.box3, styles.box]}>
          <Text style= {styles.text}>
            Blue
          </Text>
        </View>
        <View style={[styles.box3, styles.box]}>
          <Text style= {styles.text}>
            Blue
          </Text>
        </View>
        </View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  heading: {
    color: '#202B3C',
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 10,
  },
    container: {
        display: "flex",
        flexDirection: "row",
    },
    box: {
        height: 72,
        width: 72,
        marginHorizontal: 5,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    box1: {
        backgroundColor: "#55A981",
    },
    box2: {
        backgroundColor: "#D96A65",
    },
    box3: {
        backgroundColor: "#5B83C4",
    },
    text: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '600',
    }
})

export default Cards