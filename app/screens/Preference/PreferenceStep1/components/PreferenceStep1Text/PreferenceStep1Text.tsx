import React from 'react'
import {
   PreferenceStep1TextContainer,
   PreferenceStep1Title,
   PreferenceStep1TSubtitle,
} from './styled'

const PreferenceStep1Text = () => {
   const title = "Let's choose your first conversational partner "
   const text =
      "Set your preference, and we'll help you find  conversational partner. Select favorite fields, and we'll recommend top personalities for you to chat with!"

   return (
      <PreferenceStep1TextContainer>
         <PreferenceStep1Title>{title}</PreferenceStep1Title>
         <PreferenceStep1TSubtitle>{text}</PreferenceStep1TSubtitle>
      </PreferenceStep1TextContainer>
   )
}

export default PreferenceStep1Text
