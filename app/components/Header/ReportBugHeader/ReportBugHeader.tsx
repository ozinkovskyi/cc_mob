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

const ReportBugHeader = memo(() => {
   const { callback, isDisabled } = useAppSelector(selectReport)
   const dispatch = useAppDispatch()
   const handleDonePress = () => {
      if (callback && !isDisabled) {
         callback()
         dispatch(setIsDisabled(!isDisabled))
         setTimeout(() => {
            Toast.show({
               type: 'success',
               text1: 'Report bug successfully sent.',
               position: 'bottom',
               visibilityTime: 1000,
            })
         }, 900)
      }
   }
   return (
      <>
         <ReportBugHeaderContainer>
            <BackButton label="Back" isArrow={true} />
            <ReportBugHeaderTitle>Report Bug</ReportBugHeaderTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               Send
            </AnimatedText>
         </ReportBugHeaderContainer>
         <ReportBugHeaderLine />
      </>
   )
})

export default ReportBugHeader
