
import { View, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import FlatCards from './components/FlatCards'
import ScrollableCards from './components/ScrollableCards'
import ImageCard from './components/ImageCard'
import ChatSection from './components/ChatSection'
import ActionCard from './components/ActionCard'

const App = () => {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <FlatCards />
          <ScrollableCards />
          <ImageCard />
          <ChatSection />
          <ActionCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default App