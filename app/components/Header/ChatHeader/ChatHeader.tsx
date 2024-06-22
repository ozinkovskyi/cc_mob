import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated } from 'react-native'
import InputSearch from '../Search/Search'
import {
   clearSelectedConversationIds,
   getIsEdit,
   getSelectedConversationIds,
   removeConversations,
   toggleIsEdit,
} from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import CreateButton from '../CreateButton/CreateButton'
import { openModal } from '../../../store/slices/modalSlice.ts'
import { ModalTypes, SearchTypes } from '../../../../constants'
import {
   AnimatedText,
   ChatHeaderContainer,
   ChatHeaderLine,
   ChatHeaderText,
   CreateBtnWrapper,
   DoneText,
   DoneWrapper,
   Row,
} from './styled'
import NetInfo from '@react-native-community/netinfo'
import { useTranslation } from 'react-i18next'

const ChatHeader = memo(() => {
   const [isConnected, setIsConnected] = useState(true)
   const opacityAnim = useRef(new Animated.Value(1)).current
   const selectedConversationIds = useAppSelector(getSelectedConversationIds)
   const isEdit = useAppSelector(getIsEdit)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   useEffect(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
         setIsConnected(state.isConnected)
      })

      return () => {
         unsubscribe()
      }
   }, [])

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
         dispatch(clearSelectedConversationIds())
         animateOpacity(1, () => {})
      })
   }, [dispatch, isEdit, animateOpacity])

   const handleDelete = useCallback(async () => {
      if (selectedConversationIds.length) {
         await dispatch(removeConversations(selectedConversationIds)).unwrap()
         dispatch(toggleIsEdit(!isEdit))
         dispatch(clearSelectedConversationIds())
      }
   }, [selectedConversationIds, dispatch, isEdit])

   const handleOpenModal = useCallback(() => {
      if (selectedConversationIds.length) {
         dispatch(
            openModal({
               isVisible: true,
               type: ModalTypes.DELETE_CONVERSATION_MULTIPLE,
               onPress: handleDelete,
            })
         )
      }
   }, [dispatch, handleDelete, selectedConversationIds.length])

   return (
      <ChatHeaderContainer>
         <Row>
            <AnimatedText
               style={{ opacity: opacityAnim }}
               onPress={isEdit ? handleOpenModal : toggleEdit}
               isEdit={isEdit}
               isDisabled={!selectedConversationIds.length}
            >
               {isEdit ? t('common.delete') : t('common.edit')}
            </AnimatedText>
            {isConnected ? (
               <ChatHeaderText>{t('screens.chats.title')}</ChatHeaderText>
            ) : (
               <ChatHeaderText> {t('common.waitingForNetwork')}</ChatHeaderText>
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
               <CreateBtnWrapper>
                  <CreateButton />
               </CreateBtnWrapper>
            )}
         </Row>
         <Row>
            <InputSearch
               searchType={SearchTypes.CONVERSATION}
               placeholder={t('common.search')}
            />
         </Row>
         <ChatHeaderLine />
      </ChatHeaderContainer>
   )
})

export default ChatHeader
