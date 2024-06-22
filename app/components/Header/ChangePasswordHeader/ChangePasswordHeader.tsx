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
import { useTranslation } from 'react-i18next'

const ChangePasswordHeader = memo(() => {
   const { t } = useTranslation()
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
            <BackButton label={t('common.back')} isArrow={true} />
            <ReportBugHeaderTitle>
               {t('screens.change_password.title')}
            </ReportBugHeaderTitle>
            <AnimatedText onPress={handleDonePress} isDisabled={isDisabled}>
               {isStep4 ? t('common.done') : t('common.next')}
            </AnimatedText>
         </ReportBugHeaderContainer>
         <ReportBugHeaderLine />
      </>
   )
})

export default ChangePasswordHeader
