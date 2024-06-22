import React, { useEffect, useRef } from 'react'
import { useAppSelector } from '../../hooks'
import { selectLoading } from '../../store/slices/userSlice'
import theme from '../../../theme'
import Button from '../../components/common/Button'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../components/common/Form/FormInput'
import { ErrorFormText } from '../../components/common/Form/ErrorFormText'
import {
   BtnWrapper,
   HintText,
   RecoveryPassContainer,
   RecoveryPassFormContainer,
} from './styled'
import { checkMail } from '../../services/api/userApi'
import { SCREENS_NAME } from '../../../constants'
import Toast from 'react-native-toast-message'
import { useTranslation } from 'react-i18next'

const RecoveryPassword = ({ navigation }) => {
   const focusRef = useRef(null)
   const loading = useAppSelector(selectLoading)
   const { t } = useTranslation()

   const validationSchema = Yup.object().shape({
      email: Yup.string()
         .email(t('validation_messages.invalidEmailFormat'))
         .required(t('validation_messages.required')),
   })

   const {
      control,
      handleSubmit,
      formState: { errors },
      setError,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onSubmit',
   })

   const onSubmit = async data => {
      try {
         const { email } = data
         if (email) {
            await checkMail(email)
               .then(res => {
                  if (res.data?.isExist) {
                     navigation.navigate(SCREENS_NAME.LOGIN)
                     setTimeout(() => {
                        Toast.show({
                           type: 'success',
                           text1: t('toast_messages.reset_link'),
                           position: 'bottom',
                           visibilityTime: 1000,
                        })
                     }, 900)
                  }
               })
               .catch(e => {
                  setError('email', {
                     type: 'manual',
                     message: e.response?.data?.message || e?.data?.message,
                  })
               })
         }
      } catch (e) {
         console.error(e)
      }
   }

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <RecoveryPassContainer>
         <RecoveryPassFormContainer>
            <Controller
               name="email"
               control={control}
               defaultValue=""
               render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                     mode={'outlined'}
                     label={t('common.email')}
                     accessibilityLabel={'Email'}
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
            <HintText>{t('screens.recovery_pass.hint')}</HintText>
         </RecoveryPassFormContainer>
         <BtnWrapper>
            <Button
               onPress={handleSubmit(onSubmit)}
               title={t('common.send')}
               loading={loading}
               borderRadius={'14'}
            />
         </BtnWrapper>
      </RecoveryPassContainer>
   )
}

export default RecoveryPassword
