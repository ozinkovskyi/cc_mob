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
import { useTranslation } from 'react-i18next'

const ProfileHeader = memo(() => {
   const { callback, isDisabled } = useAppSelector(selectProfile)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()
   const handleDonePress = () => {
      if (callback && !isDisabled) {
         callback()
         dispatch(setIsDisabled(!isDisabled))
         setTimeout(() => {
            Toast.show({
               type: 'success',
               text1: t('toast_messages.profile_updated'),
               position: 'bottom',
               visibilityTime: 1000,
            })
         }, 900)
      }
   }
   return (
      <>
         <ProfileHeaderContainer>
            <BackButton label={t('common.cancel')} />
            <ProfileTitle>{t('screens.profile.title')}</ProfileTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               {t('common.done')}
            </AnimatedText>
         </ProfileHeaderContainer>
         <ProfileHeaderLine />
      </>
   )
})

export default ProfileHeader
