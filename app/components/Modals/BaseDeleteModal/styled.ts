import styled from 'styled-components/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { BlurView } from 'expo-blur'
import theme from '../../../../theme'

export const ModalBackground = styled(TouchableOpacity)`
   flex: 1;
   justify-content: flex-end;
   align-items: center;
   background: rgba(0, 0, 0, 0.6);
   padding: 0 0 30px 0;
   border-radius: 14px;
`

export const ModalContainer = styled(View)`
   width: 90%;
   background: transparent;
   gap: 8px;
`

export const SecondModalRow = styled(View)`
   border-radius: 14px;
   justify-content: center;
   align-items: center;
`

export const DeleteButton = styled(TouchableOpacity)`
   width: 100%;
   height: 46px;
   background: transparent;
   justify-content: center;
   align-items: center;
   border-radius: 0 0 14px 14px;
`

export const DeleteText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.error};
`

export const CancelButton = styled(TouchableOpacity)`
   width: 100%;
   height: 46px;
   background: transparent;
   justify-content: center;
   align-items: center;
   border-radius: 14px;
`

export const CancelText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

export const BlurWrapper = styled(BlurView)`
   width: 100%;
   border-radius: 14px;
   overflow: hidden;
`
