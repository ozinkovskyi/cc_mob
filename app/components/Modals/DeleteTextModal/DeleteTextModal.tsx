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
import { useTranslation } from 'react-i18next'

const DeleteTextModal = ({ onClose, onPress, text, title }) => {
   const { t } = useTranslation()
   return (
      <ModalContainer>
         <BlurWrapper intensity={60}>
            <FirstModalRow>
               <ModalTitleText>{title}</ModalTitleText>
               <ModalSubtitleText>{text}</ModalSubtitleText>
               <DivideLine />
               <DeleteButton onPress={onPress}>
                  <DeleteText>{t('common.delete')}</DeleteText>
               </DeleteButton>
            </FirstModalRow>
         </BlurWrapper>
         <BlurWrapper intensity={60}>
            <SecondModalRow>
               <CancelButton onPress={onClose}>
                  <CancelText>{t('common.cancel')}</CancelText>
               </CancelButton>
            </SecondModalRow>
         </BlurWrapper>
      </ModalContainer>
   )
}

export default DeleteTextModal
