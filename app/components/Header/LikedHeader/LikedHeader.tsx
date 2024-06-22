import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated } from 'react-native'
import {
   clearSelectedConversationIds,
   getIsEdit,
   toggleIsEdit,
} from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import SearchBtn from '../ConversationHeader/components/SearchBtn/SearchBtn'
import {
   AnimatedText,
   BtnWrapper,
   DoneText,
   DoneWrapper,
   LikedHeaderContainer,
   LikedHeaderLine,
   LikedHeaderText,
   Row,
} from './styled'
import { getIsSearch, toggleSearch } from '../../../store/slices/searchSlice'
import InputSearch from '../Search/Search'
import { ModalTypes, SearchTypes } from '../../../../constants'
import {
   clearSelectedLikedMessageIds,
   getSelectedLikedMessageIds,
   removeLikedMessages,
} from '../../../store/slices/likedSlice'
import { openModal } from '../../../store/slices/modalSlice.ts'
import NetInfo from '@react-native-community/netinfo'
import { useTranslation } from 'react-i18next'

const LikedHeader = memo(() => {
   const [isConnected, setIsConnected] = useState<boolean>(true)
   const isEdit = useAppSelector(getIsEdit)
   const opacityAnim = useRef(new Animated.Value(1)).current
   const selectedLikedMessageIds = useAppSelector(getSelectedLikedMessageIds)
   const isSearch = useAppSelector(getIsSearch)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const animateOpacity = useCallback(
      (toValue, onComplete) => {
         Animated.timing(opacityAnim, {
            toValue,
            duration: 50,
            useNativeDriver: true,
         }).start(() => {
            onComplete()
         })
      },
      [opacityAnim]
   )

   const toggleEdit = useCallback(() => {
      animateOpacity(0, () => {
         dispatch(toggleIsEdit(!isEdit))
         dispatch(clearSelectedLikedMessageIds())
         animateOpacity(1, () => {})
      })
   }, [dispatch, isEdit, animateOpacity])

   const handleDelete = useCallback(async () => {
      if (selectedLikedMessageIds.length) {
         await dispatch(removeLikedMessages(selectedLikedMessageIds)).unwrap()
         dispatch(toggleIsEdit(!isEdit))
         dispatch(clearSelectedConversationIds())
      }
   }, [selectedLikedMessageIds, dispatch, isEdit])

   const handleToggle = () => {
      dispatch(toggleSearch(!isSearch))
   }

   const handleOpenModal = useCallback(() => {
      if (selectedLikedMessageIds.length) {
         dispatch(
            openModal({
               isVisible: true,
               type: ModalTypes.DELETE_LIKED_MULTIPLE,
               onPress: handleDelete,
            })
         )
      }
   }, [dispatch, handleDelete, selectedLikedMessageIds.length])

   useEffect(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
         setIsConnected(state.isConnected)
      })

      return () => {
         unsubscribe()
      }
   }, [])

   return (
      <LikedHeaderContainer>
         {isSearch ? (
            <Row>
               <InputSearch
                  searchType={SearchTypes.LIKED}
                  placeholder={t('common.search')}
               />
            </Row>
         ) : (
            <Row>
               <AnimatedText
                  style={{ opacity: opacityAnim }}
                  onPress={isEdit ? handleOpenModal : toggleEdit}
                  isEdit={isEdit}
                  isDisabled={!selectedLikedMessageIds.length}
               >
                  {isEdit ? t('common.delete') : t('common.edit')}
               </AnimatedText>
               {isConnected ? (
                  <LikedHeaderText>{t('screens.liked.title')}</LikedHeaderText>
               ) : (
                  <LikedHeaderText>
                     {t('common.waitingForNetwork')}
                  </LikedHeaderText>
               )}
               {isEdit ? (
                  <DoneWrapper>
                     <DoneText
                        onPress={toggleEdit}
                        style={{ opacity: opacityAnim }}
                     >
                        {t('common.done')}
                     </DoneText>
                  </DoneWrapper>
               ) : (
                  <BtnWrapper>
                     <SearchBtn onPress={handleToggle} />
                  </BtnWrapper>
               )}
            </Row>
         )}
         <LikedHeaderLine />
      </LikedHeaderContainer>
   )
})

export default LikedHeader
