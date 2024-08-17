import React, { RefObject } from 'react'
import { View } from 'react-native'
import { formattedDate } from '../../../../utils'
import LikeHeart from './components/LikeHeart/LikeHeart'
import {
   DateText,
   MessageContainer,
   MessageContentWrapper,
   MessageText,
} from './styled'
import { highlightSearchText } from '../../../../utils/highlightSearchText'
import { useAppSelector } from '../../../../hooks'
import { getSearchText } from '../../../../store/slices/searchSlice'
import MessageTail from '../MessageTail/MessageTail'

interface IMessageContentProps {
   onLongPress: () => void
   messageRef?: RefObject<View>
   messageStyle?: object
   elevated: boolean
   role: string
   text: string
   date: string
   isModal?: boolean
   isLiked?: boolean
   messageId?: string
}

const MessageContent: React.FC<IMessageContentProps> = ({
   onLongPress,
   messageRef,
   elevated,
   role,
   text,
   date,
   messageId,
   isModal = false,
   isLiked = false,
}) => {
   const isOpen = isLiked && !isModal
   const searchText = useAppSelector(getSearchText)
   const isShortLength = text.length < 16 ? 1 : 5
   return (
      <>
         <MessageTail role={role} />
         <MessageContentWrapper onLongPress={onLongPress}>
            <MessageContainer
               ref={messageRef}
               role={role}
               shiftDate={true}
               elevated={elevated}
            >
               <MessageText
                  style={{
                     paddingRight: text.length <= 40 ? 38 : 0,
                  }}
               >
                  {searchText
                     ? highlightSearchText(text, searchText)
                     : text + `${'  '.repeat(isShortLength)}\u200B`}
               </MessageText>
               <DateText>{formattedDate(date)}</DateText>
               {isOpen && <LikeHeart messageId={messageId} />}
            </MessageContainer>
         </MessageContentWrapper>
      </>
   )
}

export default MessageContent
