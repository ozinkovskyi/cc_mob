import { useEffect, useRef } from 'react'
import { useAppDispatch } from '../../../hooks'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import useOutsideClick from '../../../utils/hooks/useOutsideClick'
import * as Yup from 'yup'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { SCREENS_NAME } from '../../../../constants'
import { TouchableWithoutFeedback } from 'react-native'
import { Step2Container, Step2FormContainer, Step2InputText } from './styled'
import { FormInput } from '../../../components/common/Form/FormInput'
import theme from '../../../../theme'
import { ErrorFormText } from '../../../components/common/Form/ErrorFormText'
import {
   resetFormState,
   setIsDisabled,
   setNewPassword,
   setOnSubmitCallback,
} from '../../../store/slices/passSlice'
import { useTranslation } from 'react-i18next'

interface FormFields {
   password: string
}

const Step2 = () => {
   const focusRef = useRef(null)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const dispatch = useAppDispatch()
   const { dismissKeyboard } = useOutsideClick()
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
            dispatch(setNewPassword(password))
            navigation.navigate(SCREENS_NAME.CHANGE_PASSWORD_STEP_3)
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
   }, [dispatch, handleSubmit, navigation, setError])

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
         <Step2Container>
            <Step2FormContainer>
               <Step2InputText>
                  {t('screens.change_password.hint_2')}
               </Step2InputText>
               <Controller
                  name="password"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('common.password')}
                        accessibilityLabel={'password'}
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
            </Step2FormContainer>
         </Step2Container>
      </TouchableWithoutFeedback>
   )
}

export default Step2
