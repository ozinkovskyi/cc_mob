import React from 'react'
import {
   GuidedTourSlideBottom,
   GuidedTourSlideContainer,
   GuidedTourSlideContentContainer,
   GuidedTourSlideText,
   GuidedTourSlideTitle,
} from './styled'

const GuidedTourSlidSlide = ({ title = '', text = '', content = <></> }) => {
   return (
      <GuidedTourSlideContainer>
         <GuidedTourSlideContentContainer>
            {content}
         </GuidedTourSlideContentContainer>
         <GuidedTourSlideBottom>
            <GuidedTourSlideTitle>{title}</GuidedTourSlideTitle>
            <GuidedTourSlideText>{text}</GuidedTourSlideText>
         </GuidedTourSlideBottom>
      </GuidedTourSlideContainer>
   )
}

export default GuidedTourSlidSlide
