import React, { useEffect, useRef } from 'react'
import {
   BtnWrapper,
   ProfileContainer,
   ProfileFormContainer,
   ProfileInputText,
} from './styled'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { deleteAccount, selectUser } from '../../store/slices/userSlice'
import * as Yup from 'yup'
import { shallowEqual } from 'react-redux'
import {
   selectProfile,
   setIsDisabled,
   setOnSubmitCallback,
   updateProfile,
} from '../../store/slices/profileSlice'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormInput } from '../../components/common/Form/FormInput'
import theme from '../../../theme'
import { ErrorFormText } from '../../components/common/Form/ErrorFormText'
import Button from '../../components/common/Button'
import useOutsideClick from '../../utils/hooks/useOutsideClick'
import { TouchableWithoutFeedback } from 'react-native'
import { openModal } from '../../store/slices/modalSlice.ts'
import { ModalTypes, PROFILE_BIO_MAX_LENGTH, SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { useTranslation } from 'react-i18next'
import Analytics from '../../utils/analitycs/AnalyticsService'
import { UserEvents } from '../../utils/analitycs/constants'

interface FormFields {
   username: string
   bio: string
}

const Profile = () => {
   const focusRef = useRef(null)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { username, bio } = useAppSelector(selectProfile, shallowEqual)
   const { dismissKeyboard } = useOutsideClick()
   const { t } = useTranslation()
   const user = useAppSelector(selectUser, shallowEqual)
   const validationSchema = Yup.object({
      username: Yup.string().max(30, 'Name can be at most 30 characters.'),
      bio: Yup.string().max(
         PROFILE_BIO_MAX_LENGTH,
         `Bio must be ${PROFILE_BIO_MAX_LENGTH} characters or less.`,
      ),
   })

   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setError,
      setValue,
      watch,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
      defaultValues: {
         username: '',
         bio: '',
      },
   })

   useEffect(() => {
      setValue('username', username || '')
      setValue('bio', bio || '')
   }, [username, bio, setValue])

   useEffect(() => {
      const disabled = !isValid || !isDirty || isLoading
      dispatch(setIsDisabled(disabled))
   }, [watch, isValid, isDirty, dispatch, isLoading])

   useEffect(() => {
      const onSubmit = async (formData: FormFields) => {
         try {
            await dispatch(updateProfile(formData))
            navigation.navigate(SCREENS_NAME.SETTINGS)
         } catch (e) {
            setError('username', {
               type: 'manual',
               message: e.message,
            })
            setError('bio', {
               type: 'manual',
               message: e.message,
            })
            console.error(e)
         }
      }

      dispatch(setOnSubmitCallback(handleSubmit(onSubmit)))
   }, [dispatch, handleSubmit, navigation, setError])

   const handleDelete = async () => {
      try {
         Analytics.track(UserEvents.DELETE_ACCOUNT, {
            user_id: user?.id,
            user_email: user?.email,
            user_is_activated: user?.isActivated,
         })
         await dispatch(deleteAccount()).unwrap()

         navigation.navigate(SCREENS_NAME.HOME)
      } catch (e) {
         console.error(e)
      }
   }

   const handleOpenModal = () => {
      dispatch(
         openModal({
            isVisible: true,
            type: ModalTypes.DELETE_PROFILE,
            onPress: handleDelete,
            title: t('modals.delete_account.title'),
            text: t('modals.delete_account.subtitle'),
         })
      )
   }

   return (
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
         <ProfileContainer>
            <ProfileFormContainer>
               <Controller
                  name="username"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('common.name')}
                        accessibilityLabel={'username'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        autoCapitalize="none"
                        error={!!errors.username}
                        activeOutlineColor={theme.colors.accent}
                        textColor={theme.colors.text}
                        outlineColor={'transparent'}
                        ref={focusRef}
                     />
                  )}
               />
               {errors.username && (
                  <ErrorFormText>{errors.username.message}</ErrorFormText>
               )}
               <ProfileInputText>
                  {t('screens.profile.hint_1')}
               </ProfileInputText>
               <Controller
                  name="bio"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label={t('screens.profile.bio_optional')}
                        accessibilityLabel={'bio (optional)'}
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        error={!!errors.bio}
                        activeOutlineColor={theme.colors.accent}
                        outlineColor={'transparent'}
                     />
                  )}
               />
               {errors.bio && (
                  <ErrorFormText>{errors.bio.message}</ErrorFormText>
               )}
               <ProfileInputText>
                  {t('screens.profile.hint_2')}
               </ProfileInputText>
            </ProfileFormContainer>
            <BtnWrapper>
               <Button
                  onPress={handleOpenModal}
                  title={t('modals.delete_account.title')}
                  borderRadius={'14'}
                  isDelete
               />
            </BtnWrapper>
         </ProfileContainer>
      </TouchableWithoutFeedback>
   )
}

export default Profile
