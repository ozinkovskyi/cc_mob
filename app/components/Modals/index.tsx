import { IGlobalState } from '../../models/storeModels'
import React, { FC, lazy, startTransition, Suspense } from 'react'

import { useAppDispatch, useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import { ModalBackground } from './styled'
import { Modal, Text } from 'react-native'
import { closeModal } from '../../store/slices/modalSlice.ts'
import { ModalType } from '../../../constants'

const MODALS = {
   DELETE_MESSAGE: lazy(() => import('./BaseDeleteModal/BaseDeleteModal')),
   DELETE_LIKED: lazy(() => import('./BaseDeleteModal/BaseDeleteModal')),
   DELETE_LIKED_MULTIPLE: lazy(
      () => import('./BaseDeleteModal/BaseDeleteModal')
   ),
   DELETE_LIKED_FROM_MESSAGE: lazy(
      () => import('./DeleteTextModal/DeleteTextModal')
   ),
   DELETE_CONVERSATION: lazy(() => import('./DeleteTextModal/DeleteTextModal')),
   DELETE_CONVERSATION_MULTIPLE: lazy(
      () => import('./BaseDeleteModal/BaseDeleteModal')
   ),
   DELETE_PROFILE: lazy(() => import('./DeleteTextModal/DeleteTextModal')),
   SUBSCRIPTION_NOT_FOUND: lazy(() => import('./InformModal/InformModal')),
}

const GlobalModal: FC = () => {
   const dispatch = useAppDispatch()
   const { type, isVisible, onPress, text, title } = useAppSelector(
      (state: IGlobalState) => state.modal,
      shallowEqual
   )
   const handleClose = () => {
      startTransition(() => {
         dispatch(closeModal())
      })
   }

   const handlePress = () => {
      startTransition(() => {
         if (onPress) onPress()
         handleClose()
      })
   }

   const renderModal = () => {
      const ModalComponent = MODALS[type as ModalType]
      return ModalComponent ? (
         <Suspense fallback={<Text>Loading...</Text>}>
            <ModalComponent
               onPress={handlePress}
               onClose={handleClose}
               text={text}
               title={title}
            />
         </Suspense>
      ) : null
   }

   return (
      <Modal
         animationType="fade"
         transparent={true}
         visible={isVisible}
         onRequestClose={handleClose}
      >
         <ModalBackground onPress={handleClose}>
            {renderModal()}
         </ModalBackground>
      </Modal>
   )
}

export default GlobalModal
