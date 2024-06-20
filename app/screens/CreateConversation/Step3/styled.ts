import { ImageBackground, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../theme'

export const CreateConversationListContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
`

export const ImageContainer = styled(ImageBackground)`
   flex: 1;
   width: 100%;
   justify-content: space-around;
   align-content: center;
`
