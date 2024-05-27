import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import {
   HiddenBlock,
   LanguageHeaderContainer,
   LanguageHeaderLine,
   LanguageHeaderTitle,
} from './styled'

const LanguageHeader = memo(() => {
   return (
      <>
         <LanguageHeaderContainer>
            <BackButton label="Back" isArrow={true} />
            <LanguageHeaderTitle>Language</LanguageHeaderTitle>
            <HiddenBlock>.</HiddenBlock>
         </LanguageHeaderContainer>
         <LanguageHeaderLine />
      </>
   )
})

export default LanguageHeader
