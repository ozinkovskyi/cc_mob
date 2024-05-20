import {
   BlurWrapper,
   CancelButton,
   CancelText,
   DeleteButton,
   DivideLine,
   FirstModalRow,
   ModalContainer,
   ModalSubtitleText,
   ModalTitleText,
   SecondModalRow,
} from './styled'
import { DeleteText } from '../BaseDeleteModal/styled'

const DeleteTextModal = ({ onClose, onPress, text, title }) => {
   return (
      <ModalContainer>
         <BlurWrapper intensity={60}>
            <FirstModalRow>
               <ModalTitleText>{title}</ModalTitleText>
               <ModalSubtitleText>{text}</ModalSubtitleText>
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
   )
}

export default DeleteTextModal
