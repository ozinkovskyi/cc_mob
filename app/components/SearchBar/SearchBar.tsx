import React, { useCallback, useEffect, useState } from 'react'
import { SvgXml } from 'react-native-svg'
import {
   arrowDown,
   arrowDownActive,
   arrowUp,
   arrowUpActive,
} from '../Svg/SvgIcons'
import {
   Line,
   SearchBarContainer,
   SearchButtonContainer,
   SearchButtonWrapper,
} from './styled'
import SearchCounter from './components/SearchCounter/SearchCounter'
import IconButton from '../common/IconButton'
import { IMessage } from '../../models/storeModels/IMessage'
import { useAppSelector } from '../../hooks'
import { selectMessages } from '../../store/slices/messageSlice'
import { shallowEqual } from 'react-redux'
import { getSearchText } from '../../store/slices/searchSlice'

const useFilteredMessages = (list: IMessage[], searchText: string) => {
   return list.filter((msg: IMessage) =>
      msg.text.toLowerCase().includes(searchText.toLowerCase())
   )
}

const SearchBar = ({ scrollViewRef, scrollToRef }) => {
   const list = useAppSelector(selectMessages, shallowEqual)
   const searchText = useAppSelector(getSearchText, shallowEqual)

   const [activeMessageIndex, setActiveMessageIndex] = useState(0)
   const filteredMessageList = useFilteredMessages(list, searchText)
   const isLastMsg = filteredMessageList.length - 1 === activeMessageIndex
   const isFirstMsg = activeMessageIndex === 0

   const handleUpArrowPress = useCallback(() => {
      if (activeMessageIndex > 0) {
         const newIndex = activeMessageIndex - 1
         setActiveMessageIndex(newIndex)
         scrollToRef(scrollViewRef, filteredMessageList[newIndex].id)
      } else {
         scrollToRef(scrollViewRef, filteredMessageList[activeMessageIndex].id)
      }
   }, [activeMessageIndex, filteredMessageList, scrollToRef, scrollViewRef])

   const handleDownArrowPress = useCallback(() => {
      if (activeMessageIndex < filteredMessageList.length - 1) {
         const newIndex = activeMessageIndex + 1
         setActiveMessageIndex(newIndex)
         scrollToRef(scrollViewRef, filteredMessageList[newIndex].id)
      }
   }, [activeMessageIndex, filteredMessageList, scrollToRef, scrollViewRef])

   const getDisplayText = () => {
      if (searchText) {
         return filteredMessageList.length
            ? `${Math.min(
                 activeMessageIndex + 1,
                 filteredMessageList.length
              )} of ${filteredMessageList.length}`
            : 'No message found'
      }
      return ''
   }

   useEffect(() => {
      setActiveMessageIndex(0)
   }, [searchText])

   return (
      <SearchBarContainer>
         <Line />
         <SearchButtonContainer>
            <SearchCounter text={getDisplayText()} />
            <SearchButtonWrapper>
               <IconButton
                  icon={
                     <SvgXml
                        xml={
                           isFirstMsg || !searchText ? arrowUp : arrowUpActive
                        }
                     />
                  }
                  onPress={handleUpArrowPress}
                  disabled={isFirstMsg || !searchText}
               />
               <IconButton
                  icon={
                     <SvgXml
                        xml={
                           isLastMsg || !searchText
                              ? arrowDown
                              : arrowDownActive
                        }
                     />
                  }
                  onPress={handleDownArrowPress}
                  disabled={isLastMsg || !searchText}
               />
            </SearchButtonWrapper>
         </SearchButtonContainer>
      </SearchBarContainer>
   )
}

export default SearchBar
