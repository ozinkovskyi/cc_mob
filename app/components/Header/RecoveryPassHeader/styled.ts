import theme from '../../../../theme'
import { Dimensions, Text, View } from 'react-native'
import styled from 'styled-components/native'

export const screenWidth = Dimensions.get('window').width

export const RecoveryPassHeaderContainer = styled(View)`
   height: 92px;
   position: relative;
   align-items: flex-end;
   justify-content: space-between;
   padding: 12px 16px;
   background: ${theme.colors.background};
   flex-direction: row;
`

export const RecoveryPassHeaderTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const HiddenBlock = styled(Text)`
   width: 50px;
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.background};
`

export const RecoveryPassHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
