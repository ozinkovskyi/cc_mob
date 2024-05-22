import React from 'react'
import { Avatar } from 'react-native-paper'
import theme from '../../../../theme'
import { AvatarContainer } from './styled'

const InterlocutorAvatar = ({ img, label }) => {
   return (
      <AvatarContainer>
         {img ? (
            <Avatar.Image
               size={50}
               source={{
                  uri: img,
               }}
            />
         ) : (
            <Avatar.Text
               label={label}
               size={50}
               color={theme.colors.error}
               labelStyle={{
                  color: '#8B91CD',
                  fontSize: 20,
                  fontWeight: '600',
                  fontFamily: 'Manrope-SemiBold',
               }}
               style={{ backgroundColor: theme.colors.placeholder }}
            />
         )}
      </AvatarContainer>
   )
}

export default InterlocutorAvatar
