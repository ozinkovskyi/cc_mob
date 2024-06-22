import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import Toast from 'react-native-toast-message'
import { selectReport, setIsDisabled } from '../../../store/slices/reportSlice'
import {
   AnimatedText,
   ReportBugHeaderContainer,
   ReportBugHeaderLine,
   ReportBugHeaderTitle,
} from './styled'
import { useTranslation } from 'react-i18next'

const ReportBugHeader = memo(() => {
   const { callback, isDisabled } = useAppSelector(selectReport)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const handleDonePress = () => {
      if (callback && !isDisabled) {
         callback()
         dispatch(setIsDisabled(!isDisabled))
         setTimeout(() => {
            Toast.show({
               type: 'success',
               text1: t('toast_messages.report_bug'),
               position: 'bottom',
               visibilityTime: 1000,
            })
         }, 900)
      }
   }
   return (
      <>
         <ReportBugHeaderContainer>
            <BackButton label={t('common.back')} isArrow={true} />
            <ReportBugHeaderTitle>
               {t('screens.report_bug.title')}
            </ReportBugHeaderTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               {t('common.send')}
            </AnimatedText>
         </ReportBugHeaderContainer>
         <ReportBugHeaderLine />
      </>
   )
})

export default ReportBugHeader
