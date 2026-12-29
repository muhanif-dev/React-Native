import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const contacts = [
  {
    uid: '1',
    name: 'Hitesh Choudhary',
    status: 'Just an extraordinary teacher',
    imageURL:
      './image.jpg',
  },
  {
    uid: '2',
    name: 'Anurag Tiwari',
    status: 'I ♥ To Code and Teach!',
    imageURL:
      './image.jpg',
  },
  {
    uid: '3',
    name: 'Sanket Singh',
    status: 'Making your GPay smooth',
    imageURL:
      './image.jpg',
  },
  {
    uid: '4',
    name: 'Anirudh Jwala',
    status: 'Building Secure Digital Banks',
    imageURL:
      './image.jpg',
  },
];

export default function ContactList() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>ContactList</Text>
      {contacts.map(contact => (
        <View key={contact.uid} style={styles.contactCard}>
          <Image
            source={require('./image.jpg')}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View style={styles.contactDetails}>
            <Text style={styles.name} numberOfLines={1}>
              {contact.name}
            </Text>
            <Text style={styles.status} numberOfLines={1}>
              {contact.status}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    maxHeight: 340,
    backgroundColor: '#F5F6F8',
  },
  content: {
    paddingBottom: 4,
  },
  heading: {
    color: '#202B3C',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  contactCard: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: '#E8EBF0',
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E8EBF0',
  },
  contactDetails: {
    flex: 1,
    marginLeft: 11,
  },
  name: {
    color: '#202B3C',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },
  status: {
    color: '#68758A',
    fontSize: 11,
  },
});
