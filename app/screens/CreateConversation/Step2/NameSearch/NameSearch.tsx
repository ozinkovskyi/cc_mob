import React, { useEffect, useRef } from 'react'
import {
   Keyboard,
   KeyboardAvoidingView,
   Platform,
   TouchableWithoutFeedback,
   View,
} from 'react-native'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { selectLoading } from '../../../../store/slices/userSlice'
import styled from 'styled-components/native'
import theme from '../../../../../theme'
import Button from '../../../../components/common/Button'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../../../components/common/Form/FormInput'
import { ErrorFormText } from '../../../../components/common/Form/ErrorFormText'
import { SCREENS_NAME } from '../../../../../constants'
import { getConversationsOptions } from '../../../../store/slices/conversationSlice'

const NameSearchContainer = styled(KeyboardAvoidingView).attrs({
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

const NameSearchFormContainer = styled(View)`
   width: 100%;
`

const BtnWrapper = styled(View)`
   width: 100%;
   margin: 0 0 3% 0;
`

const NameSearch = ({ navigation }) => {
   const focusRef = useRef(null)
   const loading = useAppSelector(selectLoading)
   const dispatch = useAppDispatch()

   const validationSchema = Yup.object().shape({
      name: Yup.string()
         .required('This field is required.')
         .matches(/^[A-Za-zА-Яа-я\s]+$/, 'Only letters are allowed.'),
      description: Yup.string(),
   })

   const {
      control,
      handleSubmit,
      setValue,
      setError,
      formState: { errors },
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onSubmit',
      defaultValues: {
         name: '',
         description: '',
      },
   })

   const onSubmit = async data => {
      if (!data.name) {
         setError('name', {
            type: 'manual',
            message: 'Name is required',
         })
         return
      }

      try {
         const res = await dispatch(getConversationsOptions(data)).unwrap()
         if (res.error) {
            setError('name', {
               type: 'manual',
               message: res.payload || 'Error fetching conversations',
            })
         } else {
            navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION_STEP_3)
            setValue('name', '')
            setValue('description', '')
         }
      } catch (e) {
         setError('description', {
            type: 'manual',
            message: e.message || 'An unexpected error occurred',
         })
      }
   }

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
         <NameSearchContainer>
            <NameSearchFormContainer>
               <Controller
                  name="name"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label="Name"
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        autoCapitalize="none"
                        error={!!errors.name}
                        activeOutlineColor={theme.colors.accent}
                        textColor={theme.colors.text}
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.name && (
                  <ErrorFormText>{errors.name.message}</ErrorFormText>
               )}
               <Controller
                  name="description"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label="Description (optional)"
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
            </NameSearchFormContainer>
            <BtnWrapper>
               <Button
                  onPress={handleSubmit(onSubmit)}
                  title={'Continue'}
                  loading={loading}
               />
            </BtnWrapper>
         </NameSearchContainer>
      </TouchableWithoutFeedback>
   )
}

export default NameSearch
