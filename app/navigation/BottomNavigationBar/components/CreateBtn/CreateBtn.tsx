import React from 'react'

import { SvgXml } from 'react-native-svg'
import { createIco } from '../../../../components/Svg/SvgIcons'
import { CreateBtnContainer, CreateBtnWrapper, GlowEffect } from './styled'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import * as Haptics from 'expo-haptics'

const CreateBtn = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const handlePress = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
      navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION)
   }

   return (
      <CreateBtnWrapper>
         <CreateBtnContainer onPress={handlePress} mode="contained">
            <GlowEffect>
               <SvgXml xml={createIco} />
            </GlowEffect>
         </CreateBtnContainer>
      </CreateBtnWrapper>
   )
}

export default CreateBtn
