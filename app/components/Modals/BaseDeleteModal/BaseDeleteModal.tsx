import { Modal } from 'react-native'
import {
   BlurWrapper,
   CancelButton,
   CancelText,
   DeleteButton,
   DeleteText,
   ModalBackground,
   ModalContainer,
   SecondModalRow,
} from './styled'

const BaseDeleteModal = ({ onClose, onPress, isVisible }) => {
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
                  <DeleteButton onPress={onPress}>
                     <DeleteText>Delete</DeleteText>
                  </DeleteButton>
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

export default BaseDeleteModal
