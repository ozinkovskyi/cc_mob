import React, { useEffect, useRef, useState } from 'react'
import { Animated, Dimensions, Keyboard, TouchableOpacity } from 'react-native'
import theme from '../../../../theme'
import {
   getIsSearch,
   getSearchText,
   setFilteredConversationList,
   toggleSearch,
   updateSearchText,
} from '../../../store/slices/searchSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { IConversation } from '../../../models/storeModels/IConveration'
import { getConversationsList } from '../../../store/slices/conversationSlice'
import { clearIco, searchIco } from '../../Svg/SvgIcons'
import {
   CancelContainer,
   CancelText,
   ClearIcon,
   ClearIconContainer,
   InputSearchContainer,
   SearchIcon,
   SearchInputEl,
} from './styled'
import { SearchType, SearchTypes } from '../../../../constants'
import { useTranslation } from 'react-i18next'
import useCurrentLanguage from '../../../utils/hooks/useCurrentLanguage'

interface Props {
   placeholder?: string
   searchType: SearchType
}

const InputSearch: React.FC<Props> = ({ placeholder = '', searchType }) => {
   const widthAnim = useRef(new Animated.Value(100)).current
   const opacityAnim = useRef(new Animated.Value(0)).current
   const inputRef = useRef(null)
   const isSearch = useAppSelector(getIsSearch)
   const list = useAppSelector(getConversationsList)
   const searchText = useAppSelector(getSearchText)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()
   const [shouldRecalculate, setShouldRecalculate] = useState(false)
   const userLanguage = useCurrentLanguage()

   const [cancelContainerWidth, setCancelContainerWidth] = useState(0)
   const paddings = 32
   const windowWidth = Dimensions.get('window').width - paddings
   const cancelContainerPercent = Math.round(
      (cancelContainerWidth / windowWidth) * 100
   )
   const positionRight = cancelContainerWidth + 16
   const filteredList = list.filter((conversation: IConversation) =>
      conversation.interlocutor.name
         .toLowerCase()
         .includes(searchText.toLowerCase())
   )

   const handleSearch = (payload: string): void => {
      dispatch(updateSearchText(payload))
   }

   const handleAnimation = open => {
      if (open && !isSearch) {
         dispatch(toggleSearch(true))
         Animated.parallel([
            Animated.timing(widthAnim, {
               toValue: 100 - cancelContainerPercent,
               duration: 200,
               useNativeDriver: false,
            }),
            Animated.timing(opacityAnim, {
               toValue: 1,
               duration: 200,
               useNativeDriver: true,
            }),
         ]).start()
      } else if (!open && !searchText) {
         dispatch(toggleSearch(false))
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
      setShouldRecalculate(true)
   }, [userLanguage])

   useEffect(() => {
      dispatch(setFilteredConversationList(filteredList))
   }, [dispatch, filteredList])

   useEffect(() => {
      if (
         (searchType === SearchTypes.MESSAGE ||
            searchType === SearchTypes.LIKED) &&
         inputRef.current
      ) {
         inputRef.current.focus()
         widthAnim.setValue(100 - cancelContainerPercent)
      }
   }, [searchType, widthAnim, cancelContainerWidth, cancelContainerPercent])

   const onFocus = () => {
      if (
         searchType === SearchTypes.CONVERSATION ||
         searchType === SearchTypes.LANGUAGE
      ) {
         handleAnimation(true)
         inputRef.current.focus()
      }
   }

   const onBlur = () => {
      if (searchType !== SearchTypes.MESSAGE) {
         handleAnimation(false)
         Keyboard.dismiss()
      }
   }
   //TODO:: bug with focus and blur: Keyboard.dismiss() doesn't work in conversation search after liked search only
   return (
      <InputSearchContainer>
         <SearchIcon xml={searchIco} />
         {searchText && (
            <ClearIconContainer
               onPress={() => handleSearch('')}
               positionRight={positionRight}
            >
               <ClearIcon xml={clearIco} />
            </ClearIconContainer>
         )}
         <SearchInputEl
            ref={inputRef}
            placeholderTextColor={theme.colors.textSecondary}
            placeholder={placeholder}
            value={searchText}
            onChangeText={handleSearch}
            onFocus={onFocus}
            onBlur={onBlur}
            style={{
               width: widthAnim.interpolate({
                  inputRange: [80, 100],
                  outputRange: ['80%', '100%'],
               }),
            }}
         />
         <CancelContainer
            onLayout={event => {
               const { width } = event.nativeEvent.layout
               setCancelContainerWidth(width)

               if (shouldRecalculate) {
                  setCancelContainerWidth(width)
                  setShouldRecalculate(false)
               }
            }}
            style={{
               opacity:
                  searchType === SearchTypes.MESSAGE ||
                  searchType === SearchTypes.LIKED
                     ? 1
                     : opacityAnim,
            }}
         >
            <TouchableOpacity
               onPress={() => {
                  Keyboard.dismiss()
                  handleSearch('')
                  if (
                     searchType === SearchTypes.CONVERSATION ||
                     searchType === SearchTypes.LANGUAGE
                  ) {
                     handleAnimation(false)
                  } else {
                     dispatch(toggleSearch(false))
                  }
               }}
            >
               <CancelText>{t('common.cancel')}</CancelText>
            </TouchableOpacity>
         </CancelContainer>
      </InputSearchContainer>
   )
}

export default React.memo(InputSearch)
