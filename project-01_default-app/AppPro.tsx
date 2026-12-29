import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ActionCard from './components/ActionCard';
import Cards from './components/Cards';
import ContactList from './components/ContactList';
import ElevatedCards from './components/ElevatedCards';
import FancyCard from './components/FancyCard';

export default function AppPro(): React.JSX.Element {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Cards />
      <ElevatedCards />
      <FancyCard />
      <ContactList />
      <ActionCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    rowGap: 18,
  },
});
