import React, { useState } from 'react'
import Button from '../../../../components/common/Button'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import theme from '../../../../../theme'

const HomeButtons = () => {
   const [isOpen, setIsOpen] = useState(false)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const btnData = [
      {
         title: 'Continue with Apple',
         icon: 'apple',
         onPress: () => {},
      },
      { title: 'Other options', icon: '', onPress: () => setIsOpen(true) },
      {
         title: 'Continue with Google',
         icon: 'google',
         onPress: () => {},
      },
      {
         title: 'Continue with Email',
         icon: 'email',
         onPress: () => navigation.navigate(SCREENS_NAME.SIGNUP),
      },
   ]

   const appleButtonStyle = isOpen
      ? {}
      : { backgroundColor: theme.colors.accent }
   return (
      <>
         <Button
            title={btnData[0].title}
            icon={btnData[0].icon}
            onPress={btnData[0].onPress}
            style={appleButtonStyle}
         />
         {isOpen ? (
            <>
               {btnData.map(
                  (item, i) =>
                     i > 1 && (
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
            <Button
               title={btnData[1].title}
               icon={btnData[1].icon}
               onPress={btnData[1].onPress}
            />
         )}
      </>
   )
}

export default HomeButtons
