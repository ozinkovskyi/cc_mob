import React, { lazy, memo, useCallback, useRef, useState } from 'react'
import { Animated } from 'react-native'
import {
   clearSelectedConversationIds,
   getIsEdit,
   getSelectedConversationIds,
   removeConversations,
   toggleIsEdit,
} from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import SearchBtn from '../ConversationHeader/components/SearchBtn/SearchBtn'
import {
   AnimatedText,
   CreateBtnWrapper,
   DoneText,
   DoneWrapper,
   LikedHeaderContainer,
   LikedHeaderLine,
   LikedHeaderText,
   Row,
} from './styled'

const LazyBaseDeleteModal = lazy(
   () => import('../../Modals/BaseDeleteModal/BaseDeleteModal')
)

const LikedHeader = memo(() => {
   const [isOpenModal, setIsOpenModal] = useState(false)
   const isEdit = useAppSelector(getIsEdit)
   const opacityAnim = useRef(new Animated.Value(1)).current
   const selectedConversationIds = useAppSelector(getSelectedConversationIds)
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

   const handleOpenModal = useCallback(() => {
      if (selectedConversationIds.length) {
         setIsOpenModal(true)
      }
   }, [selectedConversationIds])

   const handleCloseModal = useCallback(() => {
      setIsOpenModal(false)
   }, [])

   const handleDelete = useCallback(async () => {
      if (selectedConversationIds.length) {
         await dispatch(removeConversations(selectedConversationIds)).unwrap()
         handleCloseModal()
         dispatch(toggleIsEdit(!isEdit))
         dispatch(clearSelectedConversationIds())
      }
   }, [selectedConversationIds, dispatch, handleCloseModal, isEdit])

   return (
      <LikedHeaderContainer>
         <Row>
            <AnimatedText
               style={{ opacity: opacityAnim }}
               onPress={isEdit ? handleOpenModal : toggleEdit}
               isEdit={isEdit}
               isDisabled={!selectedConversationIds.length}
            >
               {isEdit ? 'Delete' : 'Edit'}
            </AnimatedText>
            <LikedHeaderText>Liked</LikedHeaderText>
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
                  <SearchBtn />
               </CreateBtnWrapper>
            )}
         </Row>
         {/*<Row>*/}
         {/*   <SearchInput />*/}
         {/*</Row>*/}
         <LikedHeaderLine />
         {isOpenModal && (
            <LazyBaseDeleteModal
               onClose={handleCloseModal}
               onPress={handleDelete}
               isVisible={isOpenModal}
            />
         )}
      </LikedHeaderContainer>
   )
})

export default LikedHeader
