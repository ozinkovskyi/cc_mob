import React, { memo, useRef, useState } from 'react'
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
import DeleteConversationsModal from '../../Modals/DeleteConversationsModal/DeleteConversationsModal'

const screenWidth = Dimensions.get('window').width

const ChatHeaderContainer = styled(View)`
   position: relative;
   flex: 1;
   align-items: center;
   align-content: center;
`

const ChatHeaderFirstRow = styled(View)`
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

const ChatHeaderSecondRow = styled(View)`
   align-items: center;
   width: 100%;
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
   const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
   const isEdit = useAppSelector(getIsEdit)
   const opacityAnim = useRef(new Animated.Value(1)).current
   const selectedConversationIds = useAppSelector(getSelectedConversationIds)
   const dispatch = useAppDispatch()
   const handleOpen = () => {
      Animated.timing(opacityAnim, {
         toValue: 0,
         duration: 50,
         useNativeDriver: true,
      }).start(() => {
         dispatch(toggleIsEdit(!isEdit))

         Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
         }).start(() => {
            opacityAnim.setValue(1)
         })
      })
   }

   const handleClose = () => {
      Animated.timing(opacityAnim, {
         toValue: 0,
         duration: 50,
         useNativeDriver: true,
      }).start(() => {
         dispatch(toggleIsEdit(!isEdit))
         dispatch(clearSelectedConversationIds())
         Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
         }).start(() => {
            opacityAnim.setValue(1)
         })
      })
   }
   const handleOpenModal = () => {
      if (selectedConversationIds.length) {
         setIsOpenModal(true)
      }
   }

   const handleCloseModal = () => {
      setIsOpenModal(false)
   }
   const handleDelete = async () => {
      if (!selectedConversationIds.length) return

      await dispatch(removeConversations(selectedConversationIds)).unwrap()

      Animated.timing(opacityAnim, {
         toValue: 0,
         duration: 50,
         useNativeDriver: true,
      }).start(() => {
         Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
         }).start(() => {
            opacityAnim.setValue(1)
         })
      })
   }

   return (
      <ChatHeaderContainer>
         <ChatHeaderFirstRow>
            <AnimatedText
               style={{ opacity: opacityAnim }}
               onPress={isEdit ? handleOpenModal : handleOpen}
               isEdit={isEdit}
               isDisabled={!selectedConversationIds.length}
            >
               {isEdit ? 'Delete' : 'Edit'}
            </AnimatedText>
            <ChatHeaderText>Chats</ChatHeaderText>
            {isEdit ? (
               <DoneWrapper>
                  <DoneText
                     onPress={handleClose}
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
         </ChatHeaderFirstRow>
         <ChatHeaderSecondRow>
            <SearchInput />
         </ChatHeaderSecondRow>
         <ChatHeaderLine />
         <DeleteConversationsModal
            onClose={handleCloseModal}
            onPress={handleDelete}
            isVisible={isOpenModal}
         />
      </ChatHeaderContainer>
   )
})

export default ChatHeader
