import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { HiddenBlock, LoginHeaderContainer, LoginHeaderTitle } from './styled'

const LoginHeader = memo(() => {
   return (
      <LoginHeaderContainer>
         <BackButton label="Back" isArrow={true} />
         <LoginHeaderTitle>Log in</LoginHeaderTitle>
         <HiddenBlock>.</HiddenBlock>
      </LoginHeaderContainer>
   )
})

export default LoginHeader
