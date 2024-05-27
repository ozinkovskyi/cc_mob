import styled from 'styled-components/native'
import { View } from 'react-native'
import theme from '../../../../theme'

export const PrivacyAndSecurityListContainer = styled(View)`
   border-radius: 14px;
   background: ${theme.colors.surface};
   margin: 16px 0 0 0;
`

export const PrivacyAndSecurityLine = styled(View)`
   align-self: center;
   width: 90%;
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.placeholder};
`
