import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { useAppDispatch } from '../../hooks'
import { registerUser } from '../../store/slices/userSlice'

const Signup = ({ navigation }) => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const dispatch = useAppDispatch()

   const handleRegister = async () => {
      try {
         const actionResult = await dispatch(registerUser({ email, password }))

         // Check if the asynchronous action was successful
         if (registerUser.fulfilled.match(actionResult)) {
            const { payload } = actionResult
            // Additionally, check if there is a payload
            if (payload) {
               navigation.navigate('Main')
            } else {
               // Handle the case when the action is fulfilled but there's no payload
               console.error('Registration succeeded, but no payload received')
               // Here, you might want to display a message to the user
            }
         } else {
            // Handle the error if the action was not fulfilled
            console.error('Registration failed:', actionResult.error)
            // Display an error message to the user
         }
      } catch (e) {
         // Handle unexpected errors
         console.error('Failed to signup:', e)
         // Display an error message to the user
      }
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

export default Signup
