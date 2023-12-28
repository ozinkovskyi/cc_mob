import React, { useState } from 'react'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import { TextInput as PaperTextInput } from 'react-native-paper'
import { useAppDispatch } from '../../hooks'
import { registerUser } from '../../store/slices/userSlice'
import styled from 'styled-components/native'
import theme from '../../../theme'
import Button from '../../components/common/Button'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

const FormInput = styled(PaperTextInput)`
   margin-bottom: 10px;
   height: 54px;
   background: ${theme.colors.surfaceSecondary};
`

const ErrorText = styled.Text`
   color: ${theme.colors.error};
   margin: 0 0 12px 16px;
`

const SignupContainer = styled(KeyboardAvoidingView)`
   padding: 40px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

const SignupFormContainer = styled(View)`
   width: 100%;
`

const HintContainer = styled(Text)`
    margin: 6px 0 0 16px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`
export const LinkText = styled(Text)`
   ${theme.fonts.bold};
`

export const LinkContainer = styled(Text)`
   text-align: center;
   margin: 24px 0 16px 0;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`
const Signup = ({ navigation }) => {
   const dispatch = useAppDispatch()
   const [showPassword, setShowPassword] = useState<boolean>(false)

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
      mode: 'onChange',
   })
   const handleShowPassword = () => setShowPassword(!showPassword)

   const onSubmit = async data => {
      try {
         const { email, password } = data
         await dispatch(registerUser({ email, password })).unwrap()
         navigation.navigate('Main')
      } catch (error) {
         console.error('Failed to login:', error)
      }
   }

   return (
      <SignupContainer>
         <SignupFormContainer>
            <Controller
               name="email"
               control={control}
               defaultValue=""
               render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                     mode={'outlined'}
                     label="Email"
                     value={value}
                     onBlur={onBlur}
                     onChangeText={onChange}
                     autoCapitalize="none"
                     error={!!errors.email}
                     activeOutlineColor={theme.colors.accent}
                     textColor={theme.colors.text}
                     // outlineStyle={{ borderWidth: 0 }}
                  />
               )}
            />
            {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            <Controller
               name="password"
               control={control}
               defaultValue=""
               render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                     mode={'outlined'}
                     label="Password"
                     value={value}
                     onBlur={onBlur}
                     onChangeText={onChange}
                     secureTextEntry={!showPassword}
                     error={!!errors.password}
                     activeOutlineColor={theme.colors.accent}
                     textColor={theme.colors.text}
                     right={
                        <FormInput.Icon
                           icon={showPassword ? 'eye-off' : 'eye'}
                           onPress={() => setShowPassword(!showPassword)}
                        />
                     }
                  />
               )}
            />
            {errors.password && (
               <ErrorText>{errors.password.message}</ErrorText>
            )}
            <HintContainer>
               Password must contain at least 8 characters
            </HintContainer>
            <LinkContainer>
               Already have an account?{' '}
               <LinkText onPress={() => navigation.navigate('Login')}>
                  Login
               </LinkText>
            </LinkContainer>
            <PrivacyPolicy />
         </SignupFormContainer>
         <Button onPress={() => handleSubmit(onSubmit)} title={'Continue'} />
      </SignupContainer>
   )
}


export default Signup
