import theme from '../../../../theme'
import { Dimensions, Text, View } from 'react-native'
import styled from 'styled-components/native'

export const screenWidth = Dimensions.get('window').width

export const LanguageHeaderContainer = styled(View)`
   height: 155px;
   position: relative;
   flex-direction: column;
   padding: 65px 16px 12px 16px;
    gap: 16px;
   background: ${theme.colors.background};
`

export const LanguageHeaderTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const HiddenBlock = styled(Text)`
   width: 50px;
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.background};
`

export const LanguageHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

export const Row = styled(View)`
   width: 100%;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`