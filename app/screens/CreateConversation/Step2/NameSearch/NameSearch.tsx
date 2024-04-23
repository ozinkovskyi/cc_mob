import React, { useCallback, useEffect, useRef } from 'react'
import {
   ImageBackground,
   Keyboard,
   KeyboardAvoidingView,
   Platform,
   Text,
   TouchableWithoutFeedback,
   View,
} from 'react-native'
import { useAppDispatch } from '../../../../hooks'
import styled from 'styled-components/native'
import theme from '../../../../../theme'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../../../components/common/Form/FormInput'
import { ErrorFormText } from '../../../../components/common/Form/ErrorFormText'
import { SCREENS_NAME } from '../../../../../constants'
import { getConversationsOptions } from '../../../../store/slices/conversationSlice'
import bgImg from '../../../../assets/img/bg3.png'
import NextButton from '../../../../components/Header/NextButton/NextButton'

const ImageContainer = styled(ImageBackground)`
   flex: 1;
   background-color: ${theme.colors.background};
`
const NameSearchContainer = styled(KeyboardAvoidingView).attrs({
   behavior: Platform.OS === 'ios' ? 'padding' : 'height',
   keyboardVerticalOffset: Platform.OS === 'ios' ? 120 : 0,
   enabled: true,
})`
   padding: 0 16px 20px 16px;
   flex: 1;
   align-items: center;
   justify-content: center;
`

const NameSearchFormContainer = styled(View)`
   width: 100%;
`
const InputTitleContainer = styled(Text)`
   padding: 0 0 4px 0;
   ${theme.typography.body2};
   ${theme.fonts.regular};
   color: ${theme.colors.text};
`
const NameSearch = ({ navigation }) => {
   const focusRef = useRef(null)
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

   const onSubmit = useCallback(
      async data => {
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
               setValue('name', '')
               setValue('description', '')
               navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION_STEP_3)
            }
         } catch (e) {
            setError('description', {
               type: 'manual',
               message: e.message || 'An unexpected error occurred',
            })
         }
      },
      [dispatch, navigation, setError, setValue]
   )

   useEffect(() => {
      navigation.setOptions({
         headerRight: () => (
            <NextButton
               onPress={handleSubmit(onSubmit)}
               label={'Next'}
            />
         ),
      })
   }, [navigation, handleSubmit, onSubmit])


   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
         <ImageContainer source={bgImg}>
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
                  {errors.name ? (
                     <ErrorFormText>{errors.name.message}</ErrorFormText>
                  ) : (
                     <InputTitleContainer>
                        Enter the first and last name or nickname of the person
                        you want to communicate with.
                     </InputTitleContainer>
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
                  {errors.description ? (
                     <ErrorFormText>{errors.description.message}</ErrorFormText>
                  ) : (
                     <InputTitleContainer>
                        For optimal search results, please provide a description
                     </InputTitleContainer>
                  )}
               </NameSearchFormContainer>
            </NameSearchContainer>
         </ImageContainer>
      </TouchableWithoutFeedback>
   )
}

export default NameSearch
