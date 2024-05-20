import React, { useEffect, useRef, useState } from 'react'
import { Animated, Keyboard, TouchableOpacity } from 'react-native'
import theme from '../../../../theme'
import {
   getConversationSearchText,
   setFilteredConversationList,
   updateConversationSearchText,
} from '../../../store/slices/searchSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { IConversation } from '../../../models/storeModels/IConveration'
import { getConversationsList } from '../../../store/slices/conversationSlice'
import { clearIco, searchIco } from '../../Svg/SvgIcons'
import {
   CancelContainer,
   CancelText,
   ClearIcon,
   InputSearchContainer,
   SearchIcon,
   SearchInputEl,
} from './styled'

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
