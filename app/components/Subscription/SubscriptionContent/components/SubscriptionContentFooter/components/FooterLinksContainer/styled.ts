import styled from 'styled-components/native'
import { Text } from 'react-native'
import theme from '../../../../../../../../theme'

export const FooterLinksContainer = styled.View`
   flex-direction: row;
   justify-content: center;
   align-items: center;
   margin-top: 32px;
   margin-bottom: 16px;
`

export const FooterLink = styled.TouchableOpacity`
   margin-horizontal: 16px;
`

export const FooterLinkText = styled(Text)`
   color: ${theme.colors.textSecondary};
`

export const Divider = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 14px;
   margin-horizontal: 4px;
`