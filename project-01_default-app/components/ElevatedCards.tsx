import { Text, StyleSheet, View, ScrollView } from 'react-native'
import React, { Component } from 'react'

export default class ElevatedCards extends Component {
  render() {
    return (
      <View>
        <Text style = {styles.heading}>Elevated Cards</Text>
        <ScrollView horizontal={true}>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
            </View>
            <View style={[styles.box1, styles.box]}>
                <Text style= {styles.text}>
                    green
                </Text>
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
  box: {
        height: 72,
        width: 72,
        marginRight: 10,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    box1: {
        backgroundColor: "#2878f0",
    },
     text: {
      color: '#34445C',
      fontSize: 13,
      fontWeight: '600',
    }
})