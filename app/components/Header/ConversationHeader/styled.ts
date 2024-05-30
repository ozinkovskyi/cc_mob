import theme from '../../../../theme'
import styled from 'styled-components/native'
import { Dimensions, Text, View } from 'react-native'

const screenWidth = Dimensions.get('window').width

export const ConversationHeaderContainer = styled(View)`
   height: 102px;
   position: relative;
   align-items: center;
   align-content: center;
   padding: 0 12px;
   background: ${theme.colors.background};
`

export const ConversationHeaderRow = styled(View)`
   padding: 52px 0 0 0;
   flex: 1;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   width: 100%;
`

export const ConversationSearchWrapper = styled(View)`
   padding: 42px 0 0 0;
   flex: 1;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   width: 100%;
`

export const ConversationHeaderName = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
   text-align: center;
`

export const ConversationNoNetworkText = styled(Text)`
    ${theme.typography.body7};
    ${theme.fonts.semiBold};
    color: ${theme.colors.textSecondary};
    text-align: center;
`
export const ConversationHeaderNameWrapper = styled(View)``

export const BtnWrapper = styled(View)`
   margin-right: -18px;
`

export const ConversationHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
