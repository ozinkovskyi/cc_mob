import React, { memo } from 'react'
import { getSelectedInterlocutorName } from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import {
   BtnWrapper,
   ConversationHeaderContainer,
   ConversationHeaderLine,
   ConversationHeaderName,
   ConversationHeaderNameWrapper,
   ConversationHeaderRow,
   ConversationSearchWrapper,
} from './styled'
import { getIsSearch, toggleSearch } from '../../../store/slices/searchSlice'
import BackButton from '../BackButton/BackButton'
import { truncateStr } from '../../../utils'
import SearchBtn from './components/SearchBtn/SearchBtn'
import InputSearch from '../Search/Search'
import { SearchTypes } from '../../../../constants'

const ConversationHeader = memo(() => {
   const name = useAppSelector(getSelectedInterlocutorName)
   const isSearch = useAppSelector(getIsSearch)
   const dispatch = useAppDispatch()

   const handleToggle = () => {
      dispatch(toggleSearch(!isSearch))
   }

   return (
      <ConversationHeaderContainer>
         {isSearch ? (
            <ConversationSearchWrapper>
               <InputSearch searchType={SearchTypes.MESSAGE} />
            </ConversationSearchWrapper>
         ) : (
            <ConversationHeaderRow>
               <BackButton label="Back" isArrow={true} />
               <ConversationHeaderNameWrapper>
                  <ConversationHeaderName>
                     {truncateStr(name, 30)}
                  </ConversationHeaderName>
               </ConversationHeaderNameWrapper>
               <BtnWrapper>
                  <SearchBtn onPress={handleToggle} />
               </BtnWrapper>
            </ConversationHeaderRow>
         )}
         <ConversationHeaderLine />
      </ConversationHeaderContainer>
   )
})

export default ConversationHeader
