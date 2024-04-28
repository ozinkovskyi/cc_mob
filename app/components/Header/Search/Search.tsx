import React, { useEffect, useRef, useState } from 'react'
import {
   Animated,
   Keyboard,
   Text,
   TextInput,
   TouchableOpacity,
   View,
} from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { SvgXml } from 'react-native-svg'
import {
   getConversationSearchText,
   setFilteredConversationList,
   updateConversationSearchText,
} from '../../../store/slices/searchSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { IConversation } from '../../../models/storeModels/IConveration'
import { getConversationsList } from '../../../store/slices/conversationSlice'

const clearIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
  <path d="M9 1.125C4.6125 1.125 1.125 4.6125 1.125 9C1.125 13.3875 4.6125 16.875 9 16.875C13.3875 16.875 16.875 13.3875 16.875 9C16.875 4.6125 13.3875 1.125 9 1.125ZM12.0375 12.9375L9 9.9L5.9625 12.9375L5.0625 12.0375L8.1 9L5.0625 5.9625L5.9625 5.0625L9 8.1L12.0375 5.0625L12.9375 5.9625L9.9 9L12.9375 12.0375L12.0375 12.9375Z" fill="#A8A8A8"/>
</svg>`

const searchIco = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M6.3833 12.877C7.76953 12.877 9.04785 12.4287 10.0938 11.6816L14.0283 15.6162C14.2109 15.7988 14.4517 15.8901 14.709 15.8901C15.2485 15.8901 15.6304 15.4751 15.6304 14.9438C15.6304 14.6948 15.5474 14.4541 15.3647 14.2798L11.4551 10.3618C12.2769 9.28271 12.7666 7.94629 12.7666 6.49365C12.7666 2.98242 9.89453 0.110352 6.3833 0.110352C2.88037 0.110352 0 2.97412 0 6.49365C0 10.0049 2.87207 12.877 6.3833 12.877ZM6.3833 11.499C3.64404 11.499 1.37793 9.23291 1.37793 6.49365C1.37793 3.75439 3.64404 1.48828 6.3833 1.48828C9.12256 1.48828 11.3887 3.75439 11.3887 6.49365C11.3887 9.23291 9.12256 11.499 6.3833 11.499Z" fill="#A8A8A8"/>
</svg>
`

const SearchInputEl = styled(Animated.createAnimatedComponent(TextInput))`
   border-radius: 10px;
   background: ${theme.colors.placeholder};
   color: ${theme.colors.text};
   ${theme.typography.body5};
   height: 36px;
   padding: 8px 16px 8px 42px;
`
const InputSearchContainer = styled(View)`
   position: relative;
   width: 100%;
   flex-direction: row;
`

const SearchIcon = styled(SvgXml)`
   position: absolute;
   left: 16px;
   top: 9px;
   z-index: 1;
`

const ClearIcon = styled(SvgXml)`
   position: absolute;
   right: 80px;
   top: 9px;
   z-index: 1;
`
const CancelContainer = styled(Animated.View)`
   padding-left: 15px;
   align-items: center;
   justify-content: center;
`

const CancelText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body5};
`

const InputSearch = ({ placeholder = 'Search' }) => {
   const [isCancelVisible, setIsCancelVisible] = useState(false)
   const widthAnim = useRef(new Animated.Value(100)).current
   const opacityAnim = useRef(new Animated.Value(0)).current
   const list = useAppSelector(getConversationsList)
   const searchText = useAppSelector(getConversationSearchText)
   const dispatch = useAppDispatch()
   const filteredList = list.filter((conversation: IConversation) =>
      conversation.interlocutor.name
         .toLowerCase()
         .includes(searchText.toLowerCase())
   )

   const handleConversationSearch = (payload: string): void => {
      dispatch(updateConversationSearchText(payload))
   }
   const handleAnimation = open => {
      if (open && !isCancelVisible) {
         setIsCancelVisible(true)
         Animated.parallel([
            Animated.timing(widthAnim, {
               toValue: 80,
               duration: 200,
               useNativeDriver: false,
            }),
            Animated.timing(opacityAnim, {
               toValue: 1,
               duration: 200,
               useNativeDriver: true,
            }),
         ]).start()
      } else if (!open && isCancelVisible) {
         setIsCancelVisible(false)
         Animated.parallel([
            Animated.timing(widthAnim, {
               toValue: 100,
               duration: 200,
               useNativeDriver: false,
            }),
            Animated.timing(opacityAnim, {
               toValue: 0,
               duration: 200,
               useNativeDriver: true,
            }),
         ]).start()
      }
   }

   useEffect(() => {
      dispatch(setFilteredConversationList(filteredList))
   }, [dispatch, filteredList])

   return (
      <InputSearchContainer>
         <SearchIcon xml={searchIco} />
         {searchText && (
            <ClearIcon
               xml={clearIco}
               onPress={() => handleConversationSearch('')}
            />
         )}
         <SearchInputEl
            placeholderTextColor={theme.colors.textSecondary}
            placeholder={placeholder}
            value={searchText}
            onChangeText={handleConversationSearch}
            onFocus={() => handleAnimation(true)}
            onBlur={() => handleAnimation(false)}
            style={{
               width: widthAnim.interpolate({
                  inputRange: [80, 100],
                  outputRange: ['80%', '100%'],
               }),
            }}
         />
         <CancelContainer style={{ opacity: opacityAnim }}>
            <TouchableOpacity
               onPress={() => {
                  handleConversationSearch('')
                  handleAnimation(false)
                  Keyboard.dismiss()
               }}
            >
               <CancelText>Cancel</CancelText>
            </TouchableOpacity>
         </CancelContainer>
      </InputSearchContainer>
   )
}

export default InputSearch
