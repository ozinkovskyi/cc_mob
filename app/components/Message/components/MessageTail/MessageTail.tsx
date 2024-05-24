import React from 'react'
import { ROLES } from '../../../../../constants'
import { interlocutorTailIco, userTailIco } from '../../../Svg/SvgIcons'
import { MessageTailContainer } from './styled'

const MessageTail = ({ role }) => {
   const tailIco = role === ROLES.USER ? userTailIco : interlocutorTailIco

   return <MessageTailContainer xml={tailIco} role={role} />
}

export default MessageTail