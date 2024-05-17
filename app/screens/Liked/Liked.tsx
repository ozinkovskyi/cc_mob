import React, { lazy, useEffect } from 'react'
import { ScrollView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import LikedEmpty from '../../components/LikedEmpty/LikedEmpty'
import LikedMessage from '../../components/LikedMessage/LikedMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
   selectIsDeleteOpen,
   toggleMessageModal,
} from '../../store/slices/modalSlice.ts'
import {
   fetchLikedMessages,
   getLikedMessages,
   getSelectedLikedMessage,
   removeLikedMessage,
} from '../../store/slices/likedSlice'

const BaseDeleteModal = lazy(
   () => import('../../components/Modals/BaseDeleteModal/BaseDeleteModal')
)

const LikedContainer = styled(ScrollView)`
   padding: 8px 16px;
   flex: 1;
   background-color: ${theme.colors.background};
`

const Liked = () => {
   const likedList = useAppSelector(getLikedMessages)
   const isVisible = useAppSelector(selectIsDeleteOpen)
   const { id: messageId } = useAppSelector(getSelectedLikedMessage)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   const handleDeleteMessage = async () => {
      try {
         if (messageId) {
            await dispatch(removeLikedMessage(messageId)).unwrap()
            dispatch(toggleMessageModal(false))
         }
      } catch (error) {
         console.error('Error removing liked message:', error)
      }
   }

   if (!likedList.length) return <LikedEmpty />

   return (
      <LikedContainer>
         {likedList.map(msg => (
            <LikedMessage key={msg.id} {...msg} />
         ))}
         <BaseDeleteModal
            onClose={() => dispatch(toggleMessageModal(false))}
            onPress={handleDeleteMessage}
            isVisible={isVisible}
         />
      </LikedContainer>
   )
}

export default Liked
