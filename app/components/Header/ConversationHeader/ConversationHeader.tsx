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
import { SCREENS_NAME, SearchTypes } from '../../../../constants'
import NetInfo from '@react-native-community/netinfo'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import { useTranslation } from 'react-i18next'

const ConversationHeader = memo(() => {
   const [isConnected, setIsConnected] = useState(true)
   const name = useAppSelector(getSelectedInterlocutorName)
   const isSearch = useAppSelector(getIsSearch)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()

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
               <InputSearch
                  searchType={SearchTypes.MESSAGE}
                  placeholder={t('common.search')}
               />
            </ConversationSearchWrapper>
         ) : (
            <ConversationHeaderRow>
               <BackButton
                  label={t('common.back')}
                  isArrow={true}
                  onPress={() => navigation.navigate(SCREENS_NAME.MAIN)}
               />
               <ConversationHeaderNameWrapper>
                  <ConversationHeaderName>
                     {truncateStr(name, 30)}
                  </ConversationHeaderName>
                  {!isConnected ? (
                     <ConversationNoNetworkText>
                        {t('common.waitingForNetwork')}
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
