import React, { useEffect, useRef } from 'react'
import {
   ReportBugContainer,
   ReportBugFormContainer,
   ReportBugInputText,
} from './styled'
import { useAppDispatch } from '../../hooks'
import * as Yup from 'yup'
import {
   setIsDisabled,
   setOnSubmitCallback,
} from '../../store/slices/reportSlice'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../components/common/Form/FormInput'
import theme from '../../../theme'
import { ErrorFormText } from '../../components/common/Form/ErrorFormText'
import useOutsideClick from '../../utils/hooks/useOutsideClick'
import { TouchableWithoutFeedback } from 'react-native'
import { SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { sendReport } from '../../services/api/userApi'
import { useTranslation } from 'react-i18next'

interface FormFields {
   title: string
   description: string
}

const ReportBug = () => {
   const focusRef = useRef(null)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { dismissKeyboard } = useOutsideClick()
   const { t } = useTranslation()

   const validationSchema = Yup.object({
      title: Yup.string().max(
         30,
         t('validation_messages.titleMaxLength', { count: 30 })
      ),
      description: Yup.string(),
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
         title: '',
         description: '',
      },
   })

   useEffect(() => {
      setValue('title', '')
      setValue('description', '')
   }, [setValue])

   useEffect(() => {
      const disabled = !isValid || !isDirty || isLoading
      dispatch(setIsDisabled(disabled))
   }, [isValid, isDirty, dispatch, isLoading])

   useEffect(() => {
      const onSubmit = async (formData: FormFields) => {
         try {
            const { title, description } = formData
            await sendReport(title, description)
            navigation.navigate(SCREENS_NAME.SETTINGS)
         } catch (e) {
            setError('title', {
               type: 'manual',
               message: e.message,
            })
            setError('description', {
               type: 'manual',
               message: e.message,
            })
            console.error(e)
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
         <ReportBugContainer>
            <ReportBugFormContainer>
               <ReportBugInputText>
                  {t('screens.report_bug.hint')}
               </ReportBugInputText>
               <Controller
                  name="title"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('common.title')}
                        accessibilityLabel={'title'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        autoCapitalize="none"
                        error={!!errors.title}
                        activeOutlineColor={theme.colors.accent}
                        textColor={theme.colors.text}
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.title && (
                  <ErrorFormText>{errors.title.message}</ErrorFormText>
               )}
               <Controller
                  name="description"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('common.description')}
                        accessibilityLabel={'description'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        error={!!errors.description}
                        activeOutlineColor={theme.colors.accent}
                        outlineColor={'transparent'}
                     />
                  )}
               />
               {errors.description && (
                  <ErrorFormText>{errors.description.message}</ErrorFormText>
               )}
            </ReportBugFormContainer>
         </ReportBugContainer>
      </TouchableWithoutFeedback>
   )
}

export default ReportBug
