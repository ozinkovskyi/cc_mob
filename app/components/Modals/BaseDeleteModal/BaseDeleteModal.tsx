import {
   BlurWrapper,
   CancelButton,
   CancelText,
   DeleteButton,
   DeleteText,
   ModalContainer,
   SecondModalRow,
} from './styled'
import { useTranslation } from 'react-i18next'

const BaseDeleteModal = ({ onClose, onPress }) => {
   const { t } = useTranslation()

   return (
      <ModalContainer>
         <BlurWrapper intensity={60}>
            <DeleteButton onPress={onPress}>
               <DeleteText>{t('common.delete')}</DeleteText>
            </DeleteButton>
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

export default BaseDeleteModal
