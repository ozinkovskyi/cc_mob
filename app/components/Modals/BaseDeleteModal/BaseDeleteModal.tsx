import {
   BlurWrapper,
   CancelButton,
   CancelText,
   DeleteButton,
   DeleteText,
   ModalContainer,
   SecondModalRow,
} from './styled'

const BaseDeleteModal = ({ onClose, onPress }) => {
   return (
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
   )
}

export default BaseDeleteModal
