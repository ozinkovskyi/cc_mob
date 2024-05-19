import React, { RefObject } from 'react'
import { Role, Text, TouchableWithoutFeedback, View } from 'react-native'
import { formattedDate } from '../../../../utils'
import theme from '../../../../../theme'
import styled from 'styled-components/native'
import { SvgXml } from 'react-native-svg'
import { ROLES } from '../../../../../constants'

const MessageContainer = styled(View)<{
   role: Role
   shiftDate: boolean
   elevated: boolean
}>`
   position: relative;
   max-width: 85%;
   align-self: ${({ role }) =>
      role === ROLES.USER ? 'flex-end' : 'flex-start'};
   margin: 5px 10px;
   background-color: ${({ role }) =>
      role === ROLES.USER
         ? theme.colors.accent
         : theme.colors.surfaceSecondary};
   padding: 10px;
   border-radius: 24px;
`

const MessageText = styled(Text)`
   ${theme.typography.body1};
   color: ${theme.colors.text};
`

const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
   text-align: right;
`

export const likedIco = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_1746_11211)">
<path d="M24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519939 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12Z" fill="#302F2F"/>
<path d="M15.125 6C13.8344 6 12.7044 7.06188 12 8C11.2956 7.06188 10.1656 6 8.875 6C7.84764 6.00116 6.86269 6.40979 6.13624 7.13624C5.40979 7.86269 5.00116 8.84764 5 9.875C5 14.25 11.4869 17.7912 11.7631 17.9375C11.8359 17.9767 11.9173 17.9972 12 17.9972C12.0827 17.9972 12.1641 17.9767 12.2369 17.9375C12.5131 17.7912 19 14.25 19 9.875C18.9988 8.84764 18.5902 7.86269 17.8638 7.13624C17.1373 6.40979 16.1524 6.00116 15.125 6Z" fill="url(#paint0_linear_1746_11211)"/>
</g>
<defs>
<linearGradient id="paint0_linear_1746_11211" x1="6.01031" y1="2.6095" x2="29.1664" y2="19.4528" gradientUnits="userSpaceOnUse">
<stop stop-color="#D7D3F9"/>
<stop offset="0.296749" stop-color="#8B91CD"/>
<stop offset="0.533512" stop-color="#818EC2"/>
<stop offset="0.682453" stop-color="#4C5578"/>
</linearGradient>
<clipPath id="clip0_1746_11211">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>
`

const LikedIcon = styled(SvgXml)`
   position: absolute;
   right: -36px;
   top: 50%;
`

const MessageContentWrapper = styled(TouchableWithoutFeedback)``

interface IMessageContentProps {
   onLongPress: () => void
   messageRef?: RefObject<View>
   messageStyle?: object
   elevated: boolean
   role: string
   text: string
   date: string
   isModal?: boolean
   isLiked?: boolean
}

const MessageContent: React.FC<IMessageContentProps> = ({
   onLongPress,
   messageRef,
   elevated,
   role,
   text,
   date,
   isModal = false,
   isLiked = false,
}) => {
   const isOpen = isLiked && !isModal

   return (
      <MessageContentWrapper onLongPress={onLongPress}>
         <MessageContainer
            ref={messageRef}
            role={role}
            shiftDate={true}
            elevated={elevated}
         >
            <MessageText>{text}</MessageText>
            <DateText>{formattedDate(date)}</DateText>
            {isOpen && <LikedIcon xml={likedIco} />}
         </MessageContainer>
      </MessageContentWrapper>
   )
}

export default MessageContent
