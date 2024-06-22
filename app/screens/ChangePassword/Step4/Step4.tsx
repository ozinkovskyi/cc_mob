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
import { FormInput } from '../../../components/common/Form/FormInput'
import theme from '../../../../theme'
import { ErrorFormText } from '../../../components/common/Form/ErrorFormText'
import { Step4Container, Step4FormContainer, Step4InputText } from './styled'
import {
   changePassword,
   resetAllStates,
   selectPasswordStates,
   setIsDisabled,
   setOnSubmitCallback,
} from '../../../store/slices/passSlice'
import Toast from 'react-native-toast-message'
import { useTranslation } from 'react-i18next'

interface FormFields {
   hint: string
}

const Step4 = () => {
   const focusRef = useRef(null)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const dispatch = useAppDispatch()
   const { dismissKeyboard } = useOutsideClick()
   const { newPassword } = useAppSelector(selectPasswordStates)
   const { t } = useTranslation()

   const validationSchema = Yup.object({
      hint: Yup.string(),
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
         hint: '',
      },
   })

   useEffect(() => {
      setValue('hint', '')
   }, [setValue])

   useEffect(() => {
      dispatch(setIsDisabled(false))
   }, [dispatch])

   useEffect(() => {
      const onSubmit = async ({ hint }: FormFields) => {
         try {
            await dispatch(
               changePassword({ password: newPassword, hint })
            ).unwrap()
            navigation.navigate(SCREENS_NAME.SETTINGS)
            dispatch(resetAllStates())
            setTimeout(() => {
               Toast.show({
                  type: 'success',
                  text1: t('toast_messages.password_changed'),
                  position: 'bottom',
                  visibilityTime: 1000,
               })
            }, 1000)
         } catch (error) {
            setError('hint', {
               type: 'manual',
               message: error,
            })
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
         <Step4Container>
            <Step4FormContainer>
               <Step4InputText>
                  {t('screens.change_password.hint_4')}
               </Step4InputText>
               <Controller
                  name="hint"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('screens.change_password.hint_optional')}
                        accessibilityLabel={'Hint (optional)'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        autoCapitalize="none"
                        error={!!errors.hint}
                        activeOutlineColor={theme.colors.accent}
                        textColor={theme.colors.text}
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.hint && (
                  <ErrorFormText>{errors.hint.message}</ErrorFormText>
               )}
            </Step4FormContainer>
         </Step4Container>
      </TouchableWithoutFeedback>
   )
}

export default Step4
