import { Text, StyleSheet, View, Image } from 'react-native'
import React, { Component } from 'react'

export default class FancyCard extends Component {
  render() {
    return (
      <View>
        <Text style = {styles.heading}>Trending Places</Text>
       <Image
        source={require('./image.jpg')}
        style={styles.img}
        resizeMode="cover"
       />

        <View style={styles.box}>
          <Text>box</Text>
        </View>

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
  img: {
    width: '100%',
    height: 160,
    borderRadius: 14,
  },
  box: {
    width: '100%',
    height: 72,
    marginTop: 10,
    backgroundColor: '#E7EDF6',
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",

  },
});
