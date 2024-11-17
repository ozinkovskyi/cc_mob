import React, { useEffect, useRef } from 'react'
import { Keyboard, Linking, TouchableWithoutFeedback } from 'react-native'
import { useAppDispatch } from '../../../../hooks'
import theme from '../../../../../theme'
import { Controller, useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../../../components/common/Form/FormInput'
import {
   ErrorFormText,
   UnderlinedWarningFormText,
   WarningFormContainer,
   WarningFormText,
} from '../../../../components/common/Form/ErrorFormText'
import { ERR_MESSAGES, LINKS, SCREENS_NAME } from '../../../../../constants'
import {
   clearError,
   getConversationsOptions,
   setIsDisabled,
   setOnSubmitCallback,
} from '../../../../store/slices/conversationSlice'
import {
   ImageContainer,
   InputTitleContainer,
   NameSearchContainer,
   NameSearchFormContainer,
} from './styled'
import { useTranslation } from 'react-i18next'
import useCurrentLanguage from '../../../../utils/hooks/useCurrentLanguage'
import { warnIco } from '../../../../components/Svg/SvgIcons'
import { SvgXml } from 'react-native-svg'

const NameSearch = ({ navigation }) => {
   const focusRef = useRef(null)
   const dispatch = useAppDispatch()
   const userLanguage = useCurrentLanguage()
   const { t } = useTranslation()

   const validationSchema = Yup.object().shape({
      name: Yup.string().required(t('validation_messages.required')),
      description: Yup.string(),
   })

   const {
      control,
      handleSubmit,
      setValue,
      setError,
      formState: { errors, isValid, isDirty },
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
      defaultValues: {
         name: '',
         description: '',
      },
   })
   const isViolatedErr = errors?.name?.message === ERR_MESSAGES.VIOLATED_ERROR

   useEffect(() => {
      const onSubmit = async data => {
         if (!data.name) {
            setError('name', {
               type: 'manual',
               message: t('validation_messages.required'),
            })
            return
         }

         try {
            const res = await dispatch(
               getConversationsOptions({ ...data, userLanguage })
            ).unwrap()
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
            setError('name', {
               type: 'manual',
               message: e || 'An unexpected error occurred',
            })
         }
      }

      dispatch(setOnSubmitCallback(handleSubmit(onSubmit)))
   }, [dispatch, handleSubmit, navigation, setError, isValid, setValue, t])

   useEffect(() => {
      if (isDirty) {
         dispatch(setIsDisabled(false))
      }

      return () => {
         dispatch(setIsDisabled(true))
      }
   }, [dispatch, isDirty, isValid])

   useEffect(() => {
      if (focusRef.current) {
         focusRef.current.focus()
      }
   }, [])

   useEffect(() => {
      dispatch(clearError())
   }, [dispatch])

   const openURL = url => {
      Linking.canOpenURL(url).then(supported => {
         if (supported) {
            Linking.openURL(url).catch(e => console.error(e))
         } else {
            console.log("Don't know how to open URI: " + url)
         }
      })
   }

   const renderErrorContent = () => {
      if (errors.name) {
         return isViolatedErr ? (
            <WarningFormContainer>
               <SvgXml xml={warnIco} />
               <WarningFormText>
                  {t('screens.create_conversation.warning.part_1')}{' '}
                  <UnderlinedWarningFormText
                     onPress={() => openURL(LINKS.TERMS_AND_CONDITIONS)}
                  >
                     {t('screens.create_conversation.warning.terms_of_use')}
                  </UnderlinedWarningFormText>{' '}
                  {t('screens.create_conversation.warning.part_2')}{' '}
                  <UnderlinedWarningFormText
                     onPress={() => openURL(LINKS.PRIVACY_POLICY)}
                  >
                     {t('screens.create_conversation.warning.usage_policies')}
                  </UnderlinedWarningFormText>
               </WarningFormText>
            </WarningFormContainer>
         ) : (
            <ErrorFormText>{errors.name.message}</ErrorFormText>
         )
      }

      return (
         <InputTitleContainer>
            {t('screens.create_conversation.step_2.subtitle_2')}
         </InputTitleContainer>
      )
   }

   return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
         <ImageContainer>
            <NameSearchContainer>
               <NameSearchFormContainer>
                  <Controller
                     name="name"
                     control={control}
                     defaultValue=""
                     render={({ field: { onChange, onBlur, value } }) => (
                        <FormInput
                           mode={'outlined'}
                           label={t('common.name')}
                           value={value}
                           onBlur={onBlur}
                           onChangeText={value => {
                              onChange(value)
                              if (errors.name) {
                                 setError('name', {
                                    type: 'manual',
                                    message: '',
                                 })
                                 dispatch(clearError())
                              }
                           }}
                           autoCapitalize="none"
                           error={!!errors.name}
                           activeOutlineColor={theme.colors.accent}
                           textColor={theme.colors.text}
                           outlineColor={'transparent'}
                           ref={focusRef}
                        />
                     )}
                  />
                  <InputTitleContainer>
                     {t('screens.create_conversation.step_2.subtitle_1')}
                  </InputTitleContainer>
                  <Controller
                     name="description"
                     control={control}
                     defaultValue=""
                     render={({ field: { onChange, onBlur, value } }) => (
                        <FormInput
                           mode={'outlined'}
                           label={t('common.description_optional')}
                           value={value}
                           onBlur={onBlur}
                           onChangeText={onChange}
                           error={!!errors.description}
                           activeOutlineColor={theme.colors.accent}
                           outlineColor={'transparent'}
                        />
                     )}
                  />
                  {renderErrorContent()}
               </NameSearchFormContainer>
            </NameSearchContainer>
         </ImageContainer>
      </TouchableWithoutFeedback>
   )
}

export default NameSearch
