import React, { memo, useEffect } from 'react'
import {
   AnimatedText,
   CreateConversationHeaderContainer,
   CreateConversationHeaderLine,
   CreateConversationHeaderTitle,
} from './styled'
import BackButton from '../../BackButton/BackButton'
import {
   selectConversationCallback,
   selectConversationError,
   selectCreateConversationIsDisabled,
} from '../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { clearError } from '../../../../store/slices/userSlice'
import { useTranslation } from 'react-i18next'

const CreateConversationHeaderStep2 = memo(() => {
   const isDisabled = useAppSelector(selectCreateConversationIsDisabled)
   const callback = useAppSelector(selectConversationCallback)
   const err = useAppSelector(selectConversationError)
   const { t } = useTranslation()

   const dispatch = useAppDispatch()
   const handlePress = async () => {
      try {
         if (!isDisabled && callback && !err) {
            callback()
         }
      } catch (error) {
         console.error('Error search name:', error)
      }
   }

   useEffect(() => {
      dispatch(clearError())
   }, [dispatch])

   return (
      <>
         <CreateConversationHeaderContainer>
            <BackButton label={t('common.back')} />
            <CreateConversationHeaderTitle>
               {t('screens.create_conversation.step_2.title')}
            </CreateConversationHeaderTitle>
            <AnimatedText onPress={handlePress} isDisabled={isDisabled || err}>
               {t('common.next')}
            </AnimatedText>
         </CreateConversationHeaderContainer>
         <CreateConversationHeaderLine />
      </>
   )
})

export default CreateConversationHeaderStep2
