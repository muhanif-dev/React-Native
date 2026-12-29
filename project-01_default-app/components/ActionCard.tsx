import { StyleSheet, Text, View, Linking, TouchableOpacity } from 'react-native'
import React from 'react'

export default function ActionCard() {
  function openWebsite(websiteLink: string) {
    Linking.openURL(websiteLink)
  }
  return (
    <>

    <View>
      <Text style={styles.heading}>ActionCard</Text>
    </View>
    <View>
      <TouchableOpacity onPress={() => openWebsite('https://google.com')}>
        <Text style={styles.buttonText}>Visit Website</Text>
      </TouchableOpacity>
    </View>
     </>
  )
}

const styles = StyleSheet.create({
    heading: {
        color: '#202B3C',
        fontWeight: '700',
        fontSize: 18,
        marginBottom: 10,
    },
    buttonText: {
        overflow: 'hidden',
        alignSelf: 'flex-start',
        color: '#FFFFFF',
        backgroundColor: '#4C6FAE',
        fontSize: 14,
        fontWeight: '600',
        paddingHorizontal: 16,
        paddingVertical: 11,
        borderRadius: 10,
    }
})
