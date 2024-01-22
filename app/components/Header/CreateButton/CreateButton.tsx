import React from 'react'
import theme from '../../../../theme'
import { SCREENS_NAME } from '../../../../constants'
import { IconButton } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'

const CreateButton = () => {
   const navigation = useNavigation()

   return (
      <IconButton
         icon="chat-plus-outline"
         size={24}
         iconColor={theme.colors.text}
         onPress={() =>
            // @ts-ignore
            navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION_NAVIGATOR)
         }
      />
   )
}

export default CreateButton
