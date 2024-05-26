import React, { useEffect, useRef } from 'react'
import {
   BtnWrapper,
   ProfileContainer,
   ProfileFormContainer,
   ProfileInputText,
} from './styled'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { deleteAccount } from '../../store/slices/userSlice'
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
import { ModalTypes, SCREENS_NAME } from '../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'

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
   const validationSchema = Yup.object({
      username: Yup.string().max(30, 'Name can be at most 30 characters.'),
      bio: Yup.string(),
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
            title: 'Delete Account',
            text: `Are you sure you want to delete your account? All your conversations will be permanently deleted and cannot be recovered.
`,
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
                        label="Name"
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
                  Enter your name and an optional profile photo
               </ProfileInputText>
               <Controller
                  name="bio"
                  control={control}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, value } }) => (
                     <FormInput
                        mode={'outlined'}
                        label="Bio (optional)"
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
                  Within your bio, kindly share what you'd like your
                  conversation partner to learn about you. This will aid in
                  delivering responses that are better tailored and more precise
                  to your needs
               </ProfileInputText>
            </ProfileFormContainer>
            <BtnWrapper>
               <Button
                  onPress={handleOpenModal}
                  title={'Delete'}
                  borderRadius={'14'}
                  isDelete
               />
            </BtnWrapper>
         </ProfileContainer>
      </TouchableWithoutFeedback>
   )
}

export default Profile
