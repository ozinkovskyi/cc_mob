import React, { useEffect, useState } from 'react'
import {
   DotsText,
   GlowEffect,
   LoadingText,
   LoadingWrapper,
   PreferenceBtnText,
   PreferenceButtonContainer,
} from './styled'
import { useTranslation } from 'react-i18next'

const PreferenceButton = ({
   label = '',
   onPress,
   isDisabled = false,
   loading = false,
}) => {
   const [dots, setDots] = useState('')
   const { t } = useTranslation()

   useEffect(() => {
      if (loading) {
         const interval = setInterval(() => {
            setDots(prevDots => {
               if (prevDots.length < 3) {
                  return prevDots + '.'
               } else {
                  return ''
               }
            })
         }, 500)

         return () => clearInterval(interval)
      } else {
         setDots('')
      }
   }, [loading])

   return (
      <PreferenceButtonContainer onPress={onPress} isDisabled={isDisabled}>
         <GlowEffect>
            {loading ? (
               <LoadingWrapper>
                  <LoadingText>{t('common.loading')}</LoadingText>
                  <DotsText>{dots}</DotsText>
               </LoadingWrapper>
            ) : (
               <PreferenceBtnText>{label}</PreferenceBtnText>
            )}
         </GlowEffect>
      </PreferenceButtonContainer>
   )
}

export default PreferenceButton
