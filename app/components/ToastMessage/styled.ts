import { Dimensions, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { BlurView } from 'expo-blur'

const screenWidth = Dimensions.get('window').width

export const BlurWrapper = styled(BlurView)`
   width: ${screenWidth - 32}px;
   border-radius: 14px;
   overflow: hidden;
`

export const ToastContainer = styled(View)`
   height: 52px;
   padding: 0 16px;
   flex-direction: row;
   align-items: center;
`

export const ToastText = styled(Text)`
   padding: 0 8px;
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${theme.colors.text};
`

export const ErrorToastText = styled(Text)`
   padding: 0 8px;
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${theme.colors.error};
`
export const WarnToastText = styled(Text)`
   padding: 0 8px;
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${theme.colors.warning};
`