import React, { memo, useEffect, useState } from 'react'
import { getSelectedInterlocutorName } from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import {
   BtnWrapper,
   ConversationHeaderContainer,
   ConversationHeaderLine,
   ConversationHeaderName,
   ConversationHeaderNameWrapper,
   ConversationHeaderRow,
   ConversationNoNetworkText,
   ConversationSearchWrapper,
} from './styled'
import { getIsSearch, toggleSearch } from '../../../store/slices/searchSlice'
import BackButton from '../BackButton/BackButton'
import { truncateStr } from '../../../utils'
import SearchBtn from './components/SearchBtn/SearchBtn'
import InputSearch from '../Search/Search'
import { SearchTypes } from '../../../../constants'
import NetInfo from '@react-native-community/netinfo'

const ConversationHeader = memo(() => {
   const [isConnected, setIsConnected] = useState(true)
   const name = useAppSelector(getSelectedInterlocutorName)
   const isSearch = useAppSelector(getIsSearch)
   const dispatch = useAppDispatch()

   const handleToggle = () => {
      dispatch(toggleSearch(!isSearch))
   }

   useEffect(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
         setIsConnected(state.isConnected)
      })

      return () => {
         unsubscribe()
      }
   }, [])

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
                  {!isConnected ? (
                     <ConversationNoNetworkText>
                        Waiting for Network...
                     </ConversationNoNetworkText>
                  ) : null}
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
