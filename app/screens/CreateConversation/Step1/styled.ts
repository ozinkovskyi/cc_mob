import styled from 'styled-components/native'
import { Text, View } from 'react-native'
import theme from '../../../../theme'
import { Button } from 'react-native-paper'

export const CreateConversationContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: flex-end;
   padding: 0 0 60px 0;
`

export const CreateButton = styled(Button)`
   width: 100%;
   margin: 8px 0;
   background-color: ${theme.colors.accent};
   color: ${theme.colors.text};
   border-radius: 14px;
   height: 52px;
   align-items: center;
   justify-content: center;
`

export const ButtonText = styled(Text)`
   width: 100%;
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const ContentCard = styled(View)`
   width: 85%;
   align-items: center;
   background-color: ${theme.colors.background};
   border-radius: 14px;
   margin: 0 0 145px 0;
`

export const CreateButtonContainer = styled(View)`
   width: 100%;
   padding: 0 16px;
   align-items: center;
`
export const CreateConversationTitle = styled(Text)`
   ${theme.fonts.bold};
   text-align: center;
   margin: 0 0 24px 0;
`

export const CreateConversationText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
   text-align: center;
`
