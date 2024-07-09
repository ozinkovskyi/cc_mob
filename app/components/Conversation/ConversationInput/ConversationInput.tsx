import React, { useState } from 'react'
import theme from '../../../../theme'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import {
   addMessage,
   getInterlocutorResponse,
} from '../../../store/slices/messageSlice'
import { fetchConversations } from '../../../store/slices/conversationSlice'
import SendButton from './components/SendButton/SendButton'
import {
   ConversationInputContainer,
   Input,
   Line,
   SendIconContainer,
} from './styled'
import { useTranslation } from 'react-i18next'
import Analytics from '../../../utils/analitycs/AnalyticsService'
import { InteractionEvents } from '../../../utils/analitycs/constants'
import { selectUser } from '../../../store/slices/userSlice'
import { shallowEqual } from 'react-redux'

const ConversationInput = ({ conversationId }) => {
   const [messageContent, setMessageContent] = useState<string>('')
   const dispatch = useAppDispatch()
   const { t } = useTranslation()
   const user = useAppSelector(selectUser, shallowEqual)

   const handleMessageSubmit = async () => {
      if (messageContent.trim() && conversationId) {
         try {
            await dispatch(
               addMessage({ conversationId, text: messageContent.trim() })
            )
            Analytics.track(InteractionEvents.CTA_MESSAGE_CREATED, {
               user_id: user?.id,
               user_email: user?.email,
               user_is_activated: user?.isActivated,
            })
            setMessageContent('')
            await dispatch(
               getInterlocutorResponse({ conversationId, text: messageContent })
            )
            await dispatch(fetchConversations())
         } catch (error) {
            console.error('Error occurred:', error)
         }
      }
   }

   return (
      <ConversationInputContainer>
         <Line />
         <Input
            placeholder={t('conversation.placeholder')}
            placeholderTextColor={theme.colors.textSecondary}
            value={messageContent}
            onChangeText={setMessageContent}
            multiline
            numberOfLines={1}
            scrollEnabled
            isSend={!!messageContent}
         />
         <SendIconContainer isSend={!!messageContent}>
            <SendButton onPress={handleMessageSubmit} />
         </SendIconContainer>
      </ConversationInputContainer>
   )
}

export default ConversationInput
