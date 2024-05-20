import { Modal } from 'react-native'
import {
   BlurWrapper,
   CancelButton,
   CancelText,
   DeleteButton,
   DivideLine,
   FirstModalRow,
   ModalBackground,
   ModalContainer,
   ModalSubtitleText,
   ModalTitleText,
   SecondModalRow,
} from './styled'
import { DeleteText } from '../BaseDeleteModal/styled'

const DeleteModal = ({ onClose, onPress, isVisible, name }) => {
   return (
      <Modal
         animationType="fade"
         transparent={true}
         visible={isVisible}
         onRequestClose={onClose}
      >
         <ModalBackground onPress={onClose}>
            <ModalContainer>
               <BlurWrapper intensity={60}>
                  <FirstModalRow>
                     <ModalTitleText>Delete Chat</ModalTitleText>
                     <ModalSubtitleText>
                        Are you sure you want to delete the chat with {name}?
                     </ModalSubtitleText>
                     <DivideLine />
                     <DeleteButton onPress={onPress}>
                        <DeleteText>Delete</DeleteText>
                     </DeleteButton>
                  </FirstModalRow>
               </BlurWrapper>
               <BlurWrapper intensity={60}>
                  <SecondModalRow>
                     <CancelButton onPress={onClose}>
                        <CancelText>Cancel</CancelText>
                     </CancelButton>
                  </SecondModalRow>
               </BlurWrapper>
            </ModalContainer>
         </ModalBackground>
      </Modal>
   )
}

export default DeleteModal
