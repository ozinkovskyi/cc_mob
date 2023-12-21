import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { loginUser } from '../../store/slices/userSlice'
import { useAppDispatch } from '../../hooks'

const Login = ({ navigation }) => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const dispatch = useAppDispatch()

   const handleLogin = async () => {
      try {
         await dispatch(loginUser({ email, password })).then(res =>
            console.log(res, '<<<<')
         )
         navigation.navigate('Main')
      } catch (error) {
         console.error('Failed to login:', error)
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
         <Button mode="contained" onPress={handleLogin}>
            Continue
         </Button>
         <Button onPress={() => navigation.navigate('Signup')}>
            Create an account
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

export default Login
