import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { HiddenBlock, SignUpHeaderContainer, SignUpHeaderTitle } from './styled'

const SignUpHeader = memo(() => {
   return (
      <SignUpHeaderContainer>
         <BackButton label="Back" isArrow={true} />
         <SignUpHeaderTitle>Create an account</SignUpHeaderTitle>
         <HiddenBlock>.</HiddenBlock>
      </SignUpHeaderContainer>
   )
})

export default SignUpHeader
