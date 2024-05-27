import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { setIsDisabled } from '../../../store/slices/reportSlice'
import {
   AnimatedText,
   ReportBugHeaderContainer,
   ReportBugHeaderLine,
   ReportBugHeaderTitle,
} from './styled'
import { selectPasswordStates } from '../../../store/slices/passSlice'
import { useRoute } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../constants'

const ChangePasswordHeader = memo(() => {
   const { callback, isDisabled, newPassword, confirmNewPassword } =
      useAppSelector(selectPasswordStates)
   const dispatch = useAppDispatch()
   const { name: routeName } = useRoute()
   const isStep4 = routeName === SCREENS_NAME.CHANGE_PASSWORD_STEP_4
   const handleDonePress = () => {
      if (callback && !isDisabled) {
         callback()
         dispatch(setIsDisabled(!isDisabled))
      }
   }
   return (
      <>
         <ReportBugHeaderContainer>
            <BackButton label="Back" isArrow={true} />
            <ReportBugHeaderTitle>Change Password</ReportBugHeaderTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               {isStep4 ? 'Done' : 'Next'}
            </AnimatedText>
         </ReportBugHeaderContainer>
         <ReportBugHeaderLine />
      </>
   )
})

export default ChangePasswordHeader
