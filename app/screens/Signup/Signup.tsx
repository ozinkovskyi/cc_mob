import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
   registerUser,
   selectError,
   selectLoading,
} from '../../store/slices/userSlice'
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
import {
   BtnWrapper,
   HintContainer,
   SignupContainer,
   SignupFormContainer,
} from './styled'
import { useFocusEffect } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import Analytics from '../../utils/analitycs/AnalyticsService'
import { UserEvents } from '../../utils/analitycs/constants'
import { throttle } from 'lodash'

const Signup = ({ navigation }) => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const [showPassword, setShowPassword] = useState<boolean>(false)
   const focusRef = useRef(null)
   const loading = useAppSelector(selectLoading)
   const error = useAppSelector(selectError)

   const validationSchema = Yup.object().shape({
      email: Yup.string()
         .email(t('validation_messages.invalidEmailFormat'))
         .required(t('validation_messages.required')),
      password: Yup.string()
         .min(8, t('validation_messages.passLength', { count: 8 }))
         .required(t('validation_messages.required')),
   })

   const {
      control,
      handleSubmit,
      formState: { errors },
      reset,
      setError,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onSubmit',
   })
   const onSubmit = async data => {
      try {
         const { email, password } = data
         const { user } = await dispatch(
            registerUser({ email, password })
         ).unwrap()

         Analytics.track(UserEvents.SIGN_UP, {
            user_id: user?.id,
            user_email: user?.email,
            user_is_activated: user?.isActivated,
         })
         navigation.reset({
            index: 0,
            routes: [
               {
                  name: SCREENS_NAME.PREFERENCE_STEP_1,
               },
            ],
         })
      } catch (e) {
         console.error('Failed to login:', e)
      }
   }

   useEffect(() => {
      if (error) {
         setError('email', {
            type: 'manual',
         })
         setError('password', {
            type: 'manual',
            message: error?.message,
         })
      }
   }, [error, setError])

   useFocusEffect(
      useCallback(() => {
         if (focusRef.current) {
            focusRef.current.focus()
         }
         return () => {
            reset({
               email: '',
               password: '',
            })
         }
      }, [reset])
   )

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   const throttledSubmit = throttle(handleSubmit(onSubmit), 5000)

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
                     label={t('common.email')}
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
                     label={t('common.password')}
                     value={value}
                     onBlur={onBlur}
                     onChangeText={onChange}
                     error={!!errors.password}
                     activeOutlineColor={theme.colors.accent}
                     outlineColor={'transparent'}
                     secureTextEntry={!showPassword}
                     multiline={false}
                     //TODO:: replace FormInput.Icon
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
            <HintContainer>{t('screens.signup.hint')}</HintContainer>
            <Link>
               {t('screens.signup.subtitle')}{' '}
               <LinkText
                  onPress={() => navigation.navigate(SCREENS_NAME.LOGIN)}
               >
                  {t('screens.signup.loginLinkLabel')}
               </LinkText>
            </Link>
            <PrivacyPolicy />
         </SignupFormContainer>
         <BtnWrapper>
            <Button
               onPress={throttledSubmit}
               title={t('screens.signup.btn')}
               loading={loading}
               borderRadius={'14'}
            />
         </BtnWrapper>
      </SignupContainer>
   )
}

export default Signup
