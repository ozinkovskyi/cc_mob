import React, { memo, useCallback, useRef } from 'react'
import { Animated, Dimensions, View } from 'react-native'
import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import theme from '../../../../theme'
import SearchInput from '../Search/Search'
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
import { ModalTypes } from '../../../../constants'

const screenWidth = Dimensions.get('window').width

const ChatHeaderContainer = styled(View)`
   position: relative;
   flex: 1;
   align-items: center;
   align-content: center;
`

const Row = styled(View)`
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

const ChatHeaderText = styled(Text)`
   position: absolute;
   right: 42%;
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

const CreateBtnWrapper = styled(View)`
   margin-right: -16px;
`

const ChatHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

const AnimatedText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isEdit, isDisabled }) =>
      isEdit && isDisabled
         ? theme.colors.textSecondary
         : isEdit
           ? theme.colors.error
           : theme.colors.text};
`

const DoneWrapper = styled(Animated.createAnimatedComponent(View))`
   margin: 0 0 12px 0;
   height: 40px;
   align-items: center;
   justify-content: flex-end;
   padding: 0 0 2px 0;
`

const DoneText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
`

const ChatHeader = memo(() => {
   const opacityAnim = useRef(new Animated.Value(1)).current
   const selectedConversationIds = useAppSelector(getSelectedConversationIds)
   const isEdit = useAppSelector(getIsEdit)
   const dispatch = useAppDispatch()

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
               {isEdit ? 'Delete' : 'Edit'}
            </AnimatedText>
            <ChatHeaderText>Chats</ChatHeaderText>
            {isEdit ? (
               <DoneWrapper>
                  <DoneText
                     onPress={toggleEdit}
                     style={{ opacity: opacityAnim }}
                  >
                     Done
                  </DoneText>
               </DoneWrapper>
            ) : (
               <CreateBtnWrapper>
                  <CreateButton />
               </CreateBtnWrapper>
            )}
         </Row>
         <Row>
            <SearchInput />
         </Row>
         <ChatHeaderLine />
      </ChatHeaderContainer>
   )
})

export default ChatHeader
