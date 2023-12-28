import React, { useState } from 'react'
import {
   Button as PaperButton,
   TextInput as PaperTextInput,
} from 'react-native-paper'
import styled from 'styled-components/native'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as Yup from 'yup'
import { loginUser } from '../../store/slices/userSlice'
import { useAppDispatch } from '../../hooks'
import theme from '../../../theme'
import { View } from 'react-native'
import Button from '../../components/common/Button'

const LoginContainer = styled(View)`
   padding: 40px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

const LoginFormContainer = styled(View)`
   width: 100%;
`
const LoginFooterContainer = styled(View)`
   width: 100%;
`

const Title = styled.Text`
   font-size: 24px;
   font-weight: 700;
   text-align: center;
   color: ${theme.colors.text};
   margin: 0 0 40px 0;
`

const StyledTextInput = styled(PaperTextInput)`
   width: 100%;
   margin-bottom: 10px;
`

const ErrorText = styled.Text`
   color: ${theme.colors.error};
   margin-bottom: 5px;
`

const Login = ({ navigation }) => {
   const [showPassword, setShowPassword] = useState<boolean>(false)
   const dispatch = useAppDispatch()

   const validationSchema = Yup.object().shape({
      email: Yup.string()
         .email('Invalid email format')
         .required('Email is required'),
      password: Yup.string()
         .min(8, 'Password must be at least 8 characters')
         .required('Password is required'),
   })

   const {
      control,
      handleSubmit,
      formState: { errors },
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onBlur',
   })

   const handleShowPassword = () => setShowPassword(!showPassword)

   const onSubmit = async data => {
      try {
         const { email, password } = data
         await dispatch(loginUser({ email, password })).unwrap()
         navigation.navigate('Main')
      } catch (error) {
         console.error('Failed to login:', error)
      }
   }

   return (
      <LoginContainer>
         <LoginFormContainer>
            <Controller
               name="email"
               control={control}
               defaultValue=""
               render={({ field: { onChange, onBlur, value } }) => (
                  <StyledTextInput
                     label="Email"
                     value={value}
                     onBlur={onBlur}
                     onChangeText={onChange}
                     autoCapitalize="none"
                     error={!!errors.email}
                  />
               )}
            />
            {errors.email && <ErrorText>{errors.email.message}</ErrorText>}

            <Controller
               name="password"
               control={control}
               defaultValue=""
               render={({ field: { onChange, onBlur, value } }) => (
                  <StyledTextInput
                     label="Password"
                     value={value}
                     onBlur={onBlur}
                     onChangeText={onChange}
                     secureTextEntry={!showPassword}
                     error={!!errors.password}
                  />
               )}
            />
            {errors.password && (
               <ErrorText>{errors.password.message}</ErrorText>
            )}

            <PaperButton onPress={handleShowPassword}>
               {showPassword ? 'Hide Password' : 'Show Password'}
            </PaperButton>

            <PaperButton onPress={() => navigation.navigate('Signup')}>
               Create an account
            </PaperButton>
         </LoginFormContainer>

         <LoginFooterContainer>
            <Button onPress={() => handleSubmit(onSubmit)} title={'Continue'}/>
         </LoginFooterContainer>
      </LoginContainer>
   )
}

export default Login
