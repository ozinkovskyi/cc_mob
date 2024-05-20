import { Animated, View } from 'react-native'
import styled from 'styled-components/native'

export const AnimatedView = Animated.createAnimatedComponent(View)

export const AnimatedLikedIconWrapper = styled(AnimatedView)`
   position: absolute;
   right: -36px;
   top: 50%;
`
