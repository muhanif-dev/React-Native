import { Text, StyleSheet, View, Image } from 'react-native'
import React, { Component } from 'react'

export default class ImageCard extends Component {
  render() {
    return (
      <View>
        <Text style={styles.heading}>ImageCard</Text>
        <View >
            <Image
                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOd1Im5E9tSz6ITdT2uzgykTDWwiyqqyakgj87P5IZYniWucfwIbhRhK4&s=10' }}
                style={styles.image}
            />
            <View style={styles.body}>
                <Text style= {styles.name}>
                    Blue Eye of the beautiful girl. It is and art of artist.
                </Text>
                <Text style={styles.description}>
                    Description of the image. It is a beautiful image of a girl with blue eyes. There are sevral colors around the Eye.
                </Text>
                <Text style = {styles.footer}>
                    Image Price ($100)
                </Text>
            </View>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 10,
        padding: 10,
        color: 'white'
    },
    image: {
        width: '95%',
        height: 200,
        padding: 10,
        margin: 10,
        borderRadius: 10,
    },
    body: {
        padding: 10,
        margin: 10,
        backgroundColor: 'white',
        borderRadius: 10,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 20
    },
    description: {
        fontSize: 16,
        marginVertical: 10,
    },
    footer: {
        fontWeight: "bold",
        fontSize: 18
    }
})