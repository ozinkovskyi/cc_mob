import { useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import useOutsideClick from '../../../utils/hooks/useOutsideClick'
import * as Yup from 'yup'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { SCREENS_NAME } from '../../../../constants'
import { TouchableWithoutFeedback } from 'react-native'
import { Step3Container, Step3FormContainer, Step3InputText } from './styled'
import { FormInput } from '../../../components/common/Form/FormInput'
import theme from '../../../../theme'
import { ErrorFormText } from '../../../components/common/Form/ErrorFormText'
import {
   resetFormState,
   selectPasswordStates,
   setConfirmNewPassword,
   setIsDisabled,
   setOnSubmitCallback,
} from '../../../store/slices/passSlice'
import { useTranslation } from 'react-i18next'

interface FormFields {
   password: string
}

const Step3 = () => {
   const focusRef = useRef(null)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const dispatch = useAppDispatch()
   const { dismissKeyboard } = useOutsideClick()
   const { newPassword } = useAppSelector(selectPasswordStates)
   const { t } = useTranslation()

   const validationSchema = Yup.object({
      password: Yup.string()
         .min(8, t('validation_messages.passLength', { count: 8 }))
         .required(t('validation_messages.required')),
   })

   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setError,
      setValue,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
      defaultValues: {
         password: '',
      },
   })

   useEffect(() => {
      setValue('password', '')
   }, [setValue])

   useEffect(() => {
      const disabled = !isValid || !isDirty || isLoading
      dispatch(setIsDisabled(disabled))
   }, [isValid, isDirty, dispatch, isLoading])

   useEffect(() => {
      const onSubmit = async ({ password }: FormFields) => {
         try {
            dispatch(setConfirmNewPassword(password))
            if (newPassword === password) {
               navigation.navigate(SCREENS_NAME.CHANGE_PASSWORD_STEP_4)
            } else {
               setError('password', {
                  type: 'manual',
                  message: "Passwords don't match",
               })
               setValue('password', '')
            }
            dispatch(resetFormState())
         } catch (error) {
            setError('password', {
               type: 'manual',
               message: error,
            })
            setValue('password', '')
            console.error(error)
         }
      }

      dispatch(setOnSubmitCallback(handleSubmit(onSubmit)))
   }, [
      dispatch,
      handleSubmit,
      navigation,
      setError,
      newPassword,
      isValid,
      setValue,
   ])

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
         <Step3Container>
            <Step3FormContainer>
               <Step3InputText>
                  {t('screens.change_password.hint')}
               </Step3InputText>
               <Controller
                  name="password"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('screens.change_password.re_enter_pass')}
                        accessibilityLabel={'Re-enter password'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        secureTextEntry
                        autoCapitalize="none"
                        error={!!errors.password}
                        activeOutlineColor={theme.colors.accent}
                        textColor={theme.colors.text}
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.password && (
                  <ErrorFormText>{errors.password.message}</ErrorFormText>
               )}
            </Step3FormContainer>
         </Step3Container>
      </TouchableWithoutFeedback>
   )
}

export default Step3
