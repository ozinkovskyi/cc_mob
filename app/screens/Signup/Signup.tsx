import React, { useEffect, useRef, useState } from 'react'
import {
   Keyboard,
   KeyboardAvoidingView,
   Platform,
   Text,
   TouchableWithoutFeedback,
   View,
} from 'react-native'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { registerUser, selectLoading } from '../../store/slices/userSlice'
import styled from 'styled-components/native'
import theme from '../../../theme'
import Button from '../../components/common/Button'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../components/common/Form/FormInput'
import { ErrorFormText } from '../../components/common/Form/ErrorFormText'
import { Link, LinkText } from '../../components/common/Form/Link'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { SCREENS_NAME } from '../../../constants'

const SignupContainer = styled(KeyboardAvoidingView).attrs({
   behavior: Platform.OS === 'ios' ? 'padding' : 'height',
   keyboardVerticalOffset: Platform.OS === 'ios' ? 120 : 0,
   enabled: true,
})`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

const SignupFormContainer = styled(View)`
   width: 100%;
`

const HintContainer = styled(Text)`
   margin: 6px 0 6px 16px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

const BtnWrapper = styled(View)`
   width: 100%;
   margin: 0 0 3% 0;
`
const Signup = ({ navigation }) => {
   const dispatch = useAppDispatch()
   const [showPassword, setShowPassword] = useState<boolean>(false)
   const focusRef = useRef(null)
   const loading = useAppSelector(selectLoading)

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
      mode: 'onSubmit',
   })
   const onSubmit = async data => {
      try {
         const { email, password } = data
         await dispatch(registerUser({ email, password })).unwrap()
         navigation.navigate(SCREENS_NAME.MAIN)
      } catch (error) {
         console.error('Failed to login:', error)
      }
   }

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.email && (
                  <ErrorFormText>{errors.email.message}</ErrorFormText>
               )}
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
                        outlineColor={'transparent'}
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
                  <ErrorFormText>{errors.password.message}</ErrorFormText>
               )}
               <HintContainer>
                  Password must contain at least 8 characters
               </HintContainer>
               <Link>
                  Already have an account?{' '}
                  <LinkText
                     onPress={() => navigation.navigate(SCREENS_NAME.LOGIN)}
                  >
                     Login
                  </LinkText>
               </Link>
               <PrivacyPolicy />
            </SignupFormContainer>
            <BtnWrapper>
               <Button
                  onPress={handleSubmit(onSubmit)}
                  title={'Continue'}
                  loading={loading}
               />
            </BtnWrapper>
         </SignupContainer>
      </TouchableWithoutFeedback>
   )
}

export default Signup
