import React from 'react';
import { StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <StatusBar />
        <View>
          <Text>Welcome</Text>
          <Text>Muhammad Hanif</Text>
          <Text>This is my first React Native app</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
