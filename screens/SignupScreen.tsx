import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'

const SignupScreen = ({ navigation }) => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')

   const handleRegister = () => {
      // Логика регистрации
      // После успешной регистрации, возможно, перенаправление на экран входа или главный экран
   }

   return (
      <View style={styles.container}>
         <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
         />
         <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
         />
         <Button mode="contained" onPress={handleRegister}>
            Continue
         </Button>
         <Button onPress={() => navigation.navigate('Login')}>
            have an account? Login
         </Button>
      </View>
   )
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
   },
   input: {
      marginBottom: 10,
   },
})

export default SignupScreen
