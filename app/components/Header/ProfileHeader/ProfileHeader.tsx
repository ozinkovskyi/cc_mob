import React, { memo } from 'react'
import {
   AnimatedText,
   ProfileHeaderContainer,
   ProfileHeaderLine,
   ProfileTitle,
} from './styled'
import BackButton from '../BackButton/BackButton'
import {
   selectProfile,
   setIsDisabled,
} from '../../../store/slices/profileSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import Toast from 'react-native-toast-message'

const ProfileHeader = memo(() => {
   const { callback, isDisabled } = useAppSelector(selectProfile)
   const dispatch = useAppDispatch()
   const handleDonePress = () => {
      if (callback && !isDisabled) {
         callback()
         dispatch(setIsDisabled(!isDisabled))
         setTimeout(() => {
            Toast.show({
               type: 'success',
               text1: 'Profile successfully updated',
               position: 'bottom',
               visibilityTime: 1000,
            })
         }, 900)
      }
   }
   return (
      <>
         <ProfileHeaderContainer>
            <BackButton label="Cancel" />
            <ProfileTitle>Profile</ProfileTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               Done
            </AnimatedText>
         </ProfileHeaderContainer>
         <ProfileHeaderLine />
      </>
   )
})

export default ProfileHeader
