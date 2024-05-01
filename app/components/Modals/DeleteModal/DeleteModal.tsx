import styled from 'styled-components/native'
import { Modal, TouchableOpacity, View } from 'react-native'
import { Text } from 'react-native-paper'
import theme from '../../../../theme'
import { BlurView } from 'expo-blur'

const ModalBackground = styled(TouchableOpacity)`
   flex: 1;
   justify-content: flex-end;
   align-items: center;
   background: rgba(0, 0, 0, 0.6);
   padding: 0 0 30px 0;
   border-radius: 14px;
`

const ModalContainer = styled(View)`
   width: 90%;
   background: transparent;
   gap: 8px;
`
const FirstModalRow = styled(View)`
   border-radius: 14px;
   padding: 12px 0 0 0;
   align-items: center;
   justify-content: flex-end;
`

const SecondModalRow = styled(View)`
   border-radius: 14px;
   justify-content: center;
   align-items: center;
`

const DeleteButton = styled(TouchableOpacity)`
   width: 100%;
   height: 46px;
   background: transparent;
   justify-content: center;
   align-items: center;
   border-radius: 0 0 14px 14px;
`

const DivideLine = styled(View)`
   margin: 12px 0 0 0;
   width: 100%;
   height: 1px;
   background: ${theme.colors.placeholder};
`

const DeleteText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.error};
`

const CancelButton = styled(TouchableOpacity)`
   width: 100%;
   height: 46px;
   background: transparent;
   justify-content: center;
   align-items: center;
   border-radius: 14px;
`

const CancelText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

const ModalTitleText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   line-height: 21px;
`

const ModalSubtitleText = styled(Text)`
   ${theme.typography.body4};
   ${theme.fonts.regular};
   line-height: 21px;
   padding: 0 24px;
   text-align: center;
`

const BlurWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 14px;
   overflow: hidden;
`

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
               <BlurWrapper intensity={20}>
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
               <BlurWrapper intensity={20}>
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
