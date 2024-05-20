import React, { memo } from 'react'
import { getSelectedInterlocutorName } from '../../../store/slices/conversationSlice'
import { useAppSelector } from '../../../hooks'
import BackButton from '../BackButton/BackButton'
import SearchBtn from './components/SearchBtn/SearchBtn'
import { truncateStr } from '../../../utils'
import {
   BtnWrapper,
   ConversationHeaderContainer,
   ConversationHeaderLine,
   ConversationHeaderName,
   ConversationHeaderNameWrapper,
   ConversationHeaderRow,
} from './styled'

const ConversationHeader = memo(() => {
   const name = useAppSelector(getSelectedInterlocutorName)

   return (
      <ConversationHeaderContainer>
         <ConversationHeaderRow>
            <BackButton label={'Back'} isArrow={true} />
            <ConversationHeaderNameWrapper>
               <ConversationHeaderName>
                  {truncateStr(name, 30)}
               </ConversationHeaderName>
            </ConversationHeaderNameWrapper>
            <BtnWrapper>
               <SearchBtn />
            </BtnWrapper>
         </ConversationHeaderRow>
         <ConversationHeaderLine />
      </ConversationHeaderContainer>
   )
})

export default ConversationHeader
