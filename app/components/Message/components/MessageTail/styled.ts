import { SvgXml } from 'react-native-svg'
import styled from 'styled-components/native'
import { Role } from 'react-native'
import { ROLES } from '../../../../../constants'

export const MessageTailContainer = styled(SvgXml)<{
   role: Role
}>`
   ${({ role }) => (role === ROLES.USER ? 'right: 7px;' : 'left: 7px;')}
   position: absolute;
   bottom: 5px;
`
