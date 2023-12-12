import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View, ViewStyle } from 'react-native'

export default function App() {
   return (
      <View style={styles.container}>
         <Text>BE CLOSER</Text>
         <StatusBar style="auto" />
      </View>
   )
}

interface Styles {
   container: ViewStyle
}

const styles = StyleSheet.create<Styles>({
   container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
   },
})
