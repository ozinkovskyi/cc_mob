import styled from 'styled-components/native'
import theme from '../../../../theme'

export const SubscriptionToggleBarHelperContainer = styled.View`
   flex-direction: row;
   align-items: center;
   flex-wrap: nowrap; /* Prevents content from wrapping to the next line */
   height: 18px;
   z-index: 10;
   overflow: hidden; /* Ensures content doesn't overflow the container */
   gap: 5px;
   margin: 0 0 10px 55px;
`

export const ToggleHelperText = styled.Text`
   ${theme.typography.body4};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
   flex-shrink: 1;
`
