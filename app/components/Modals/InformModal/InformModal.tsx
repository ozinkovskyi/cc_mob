import { useTranslation } from 'react-i18next'
import {
   BlurWrapper,
   GradientLine,
   ModalContainer,
   OkButton,
   OkText,
   SecondModalRow,
   SubtitleText,
   TitleText,
} from './styled'

const InformModal = ({ onClose, onPress, text, title }) => {
   const { t } = useTranslation()

   return (
      <ModalContainer>
         <BlurWrapper intensity={10}>
            <TitleText>{title}</TitleText>
            <GradientLine />
            <SubtitleText>{text}</SubtitleText>
            <BlurWrapper intensity={10}>
               <SecondModalRow>
                  <OkButton onPress={onClose}>
                     <OkText>Got it</OkText>
                  </OkButton>
               </SecondModalRow>
            </BlurWrapper>
         </BlurWrapper>
      </ModalContainer>
   )
}

export default InformModal
