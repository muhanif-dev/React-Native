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
          <Text>Muhammad Hanif</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
