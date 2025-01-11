import styled from 'styled-components/native'
import { Dimensions, ImageBackground, Text, View } from 'react-native'
import theme from '../../../../../../theme'

const screenWidth = Dimensions.get('window').width

export const ConversationEmptyStateContainer = styled(View)`
   flex: 1;
   flex-direction: column;
   align-items: center;
   justify-content: center;
`

export const ImageContainer = styled(ImageBackground)`
   padding: 0;
   background-color: ${theme.colors.background};
   width: 100%;
   height: 70%;
   position: absolute;
   bottom: -100px;
   left: ${screenWidth / 5}px;
`

export const EmptyStateTitle = styled(Text)`
   ${theme.typography.headline3};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
   margin: 0 0 16px 0;
`

export const EmptyStateSubtitle = styled(Text)`
   ${theme.typography.body5};
   color: ${theme.colors.text};
   text-align: center;
`
