import { Text, StyleSheet, View, Image, ScrollView } from 'react-native'
import React, { Component } from 'react'

interface ChatItem {
  id: number
  name: string
  description: string
  image: string
}

export default class ChatSection extends Component {
  chatData: ChatItem[] = [
    {
      id: 1,
      name: 'Butterfly',
      description: 'It is a beautiful butterfly. Butterflies are insects that belong to the order Lepidoptera. They are known for their colorful wings and delicate flight.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-M-KyDF2xHb50ZK81BxNyIQmA3phnH_J9o3pl9_gcYBpsxoZI7w7dF88&s=10',
    },
    {
      id: 2,
      name: 'Parrot',
      description: 'It is a beautiful parrot. Parrots are birds that belong to the family Psittacidae. They are known for their bright colors and ability to mimic sounds.',
      image: 'https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80',
    },
    {
      id: 3,
      name: 'Man in Space',
      description: 'It is a man in space. Space exploration is the use of astronomy and space technologies to explore outer space. While the study of space is carried out mainly by astronomers with telescopes.',
      image: 'https://gratisography.com/wp-content/uploads/2025/05/gratisography-moon-robot-800x525.jpg',
    },
    {
      id: 4,
      name: 'Black Cat',
      description: 'It is a beautiful black cat. Cats are small mammals that belong to the family Felidae. They are known for their agility and independence.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHiS3bVCt0WTPIMyZObU88YEKH__j4TwMSQ3ToAVFWOaakWe7HDYYd5aJf&s=10',
    },
    {
      id: 5,
      name: 'Dog',
      description: 'It is a beautiful dog. Dogs are domesticated mammals that belong to the family Canidae. They are known for their loyalty and companionship.',
      image: 'https://c8.alamy.com/comp/3DETWD6/black-cat-sitting-on-rooftop-of-a-car-3DETWD6.jpg',
    },
  ]
  render() {
    return (
      <View>
        <Text style={styles.heading}>ChatSection</Text>
        <View>
            <ScrollView>
              
                {this.chatData.map((item) => (
                    <View key={item.id} style={styles.container}>
                        <Image 
                            source={{ uri: item.image }}
                            style={styles.image}
                        />
                        <View style={styles.body}>
                            <Text style={styles.name}>
                                {item.name}
                            </Text>
                            <Text style={styles.description}>
                                {item.description}
                            </Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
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
  container: {
    flexDirection: 'row',
    alignItems: 'center',  
    margin: 10,
    backgroundColor: "lightgray",
    borderRadius: 10,
    padding : 10
  },
  image: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },
  body: {
    margin: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: 'gray',
    width: 250,
  }
})