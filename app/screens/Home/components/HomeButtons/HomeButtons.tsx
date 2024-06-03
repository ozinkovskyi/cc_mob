import React, { useState } from 'react'
import Button from '../../../../components/common/Button'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import {
   appleIco,
   emailIco,
   googleIco,
} from '../../../../components/Svg/SvgIcons'
import { SvgXml } from 'react-native-svg'
import { AppleButton, AppleButtonText } from './styled'

const HomeButtons = () => {
   const [isOpen, setIsOpen] = useState(false)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const btnData = [
      { title: 'Other options', icon: '', onPress: () => setIsOpen(true) },
      {
         title: 'Continue with Apple',
         icon: appleIco,
         onPress: () => {},
      },
      {
         title: 'Continue with Google',
         icon: googleIco,
         onPress: () => {},
      },
      {
         title: 'Continue with Email',
         icon: emailIco,
         onPress: () => navigation.navigate(SCREENS_NAME.SIGNUP),
      },
   ]

   return (
      <>
         {isOpen ? (
            <>
               {btnData.map(
                  (item, i) =>
                     i > 0 && (
                        <React.Fragment key={i}>
                           <Button
                              title={item.title}
                              icon={item.icon}
                              onPress={item.onPress}
                           />
                        </React.Fragment>
                     )
               )}
            </>
         ) : (
            <>
               <AppleButton onPress={btnData[1].onPress}>
                  <SvgXml xml={btnData[1].icon} />
                  <AppleButtonText>{btnData[1].title}</AppleButtonText>
               </AppleButton>
               <Button
                  title={btnData[0].title}
                  icon={btnData[0].icon}
                  onPress={btnData[0].onPress}
               />
            </>
         )}
      </>
   )
}

export default HomeButtons

