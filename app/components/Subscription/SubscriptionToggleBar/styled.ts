import styled from 'styled-components/native'
import { Animated, Text, TouchableOpacity } from 'react-native'
import theme from '../../../../theme'

export const SubscriptionToggleBarContainer = styled.View`
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   height: 46px;
   border-radius: 24px;
   background-color: ${theme.colors.placeholder}; /* Dark background color */
   position: relative;
   overflow: hidden;
`

export const ToggleButton = styled(TouchableOpacity)`
   flex: 1;
   align-items: center;
   justify-content: center;
   z-index: 1;
   height: 100%;
`

export const ToggleText = styled(Text)<{ isSelected: boolean }>`
   ${theme.typography.body4};
   ${theme.fonts.bold};

   color: ${({ isSelected }) =>
      isSelected ? theme.colors.background : theme.colors.text};
`

export const AnimatedIndicator = styled(Animated.View)`
   position: absolute;
   height: 100%;
   border-radius: 24px;
   background-color: ${theme.colors.text};
   left: 0;
`
