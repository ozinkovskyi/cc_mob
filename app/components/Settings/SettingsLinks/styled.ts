import styled from 'styled-components/native'
import { View } from 'react-native'
import theme from '../../../../theme'

export const SettingsLinksContainer = styled(View)`
   border-radius: 14px;
   background: ${theme.colors.surface};
   padding: 6px 0;
   margin: 32px 0 0 0;
`

export const SettingsLine = styled(View)`
    align-self: center;
    width: 90%;
    flex: 1;
    border-bottom-width: 1px;
    border-color: ${theme.colors.placeholder};
`
