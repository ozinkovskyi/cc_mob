import styled from 'styled-components/native'
import theme from '../../../../../../theme'
import { Dimensions } from 'react-native'

const screenWidth = Dimensions.get('window').width

export const SubscriptionContentFooterContainer = styled.View`
   flex: 1;
   border-radius: 24px 24px 0px 0px;
   background: ${theme.colors.surface};
   padding: 24px 16px 0 16px;
   position: absolute;
   height: 240px;
   width: ${screenWidth}px;
   margin: 0 -16px 0 0;
   right: 0;
   bottom: -40px;
`

export const SubscriptionContentFooterTitle = styled.Text`
   ${theme.typography.body2};
   text-align: center;
   justify-content: center;
   color: ${theme.colors.text};
   margin: 0 0 8px 0;
`

export const SubscriptionContentFooterSubTitle = styled.Text`
   margin: 8px 0 0 0;
   ${theme.typography.body2};
   color: ${theme.colors.textSecondary};
   text-align: center;
`