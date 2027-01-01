import { Text, StyleSheet, View, Image, TouchableOpacity, Linking } from 'react-native'
import React, { Component } from 'react'

export default class ActionCard extends Component {
        handleReadMore(websiteLink: string) {
        Linking.openURL(websiteLink);
        }

        render() {
            return (
      <View style = {styles.container}>
        <Text style = { styles.heading}>ActionCard</Text>
        <View>
            <Image 
            source={{ uri : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOmjiK7ojRWC0hZnetTeVJ7YaAhdLt3VY5_CRbl1f9-ayoBy3W00kAXC0&s=10"
            }}
            style = {styles.image}
            />
        </View>
        <View style = {styles.cardBody}>
            <Text style = {styles.title}>
                Best Image of the year 2026
            </Text>
            <Text 
            style = {styles.discription}
            numberOfLines={3}
            >
                2026 is the year of the best image of the year. It is a beautiful image of a girl with blue eyes. There are several colors around the Eye.It is a beautiful image of a girl with blue eyes. 2026 is the year of the best image of the year.
            </Text>
            <View style = {styles.buttonContainer}>
                <TouchableOpacity 
                onPress={() => this.handleReadMore('https://www.google.com')}
                style = {styles.button}
                >
                    
                    <Text>
                        Read More...
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                onPress={() => this.handleReadMore('https://www.google.com')}
                style = {styles.button}
                >
                    <Text>
                        Follow Me
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
      </View>
            )
        }
  }


const styles = StyleSheet.create({
    container : {
        backgroundColor: 'lightgray',
        flex: 1,
        alignItems: "center",
        borderRadius: 10,
        margin: 10,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 10,
        padding: 10,
        color: 'black'
    },
    image : {
        height: 350,
        width: 400,
        margin: 10,
        borderRadius: 10,
    },
    cardBody: {
        margin: 10,
        flex: 1,
        alignItems: "center"
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    discription: {
        fontSize: 16,
        marginBottom: 10,
    },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 30,
    },
    button: {
        backgroundColor: 'lightblue',
        padding: 10,
        borderRadius: 5,
    }

})