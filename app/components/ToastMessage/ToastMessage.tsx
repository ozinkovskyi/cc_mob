import React from 'react'
import Toast from 'react-native-toast-message'
import { SvgXml } from 'react-native-svg'
import { BlurWrapper, SuccessToastContainer, SuccessToastText } from './styled'
import { successIco } from '../Svg/SvgIcons'

const ToastMessage = () => {
   const toastConfig = {
      success: props => (
         <BlurWrapper intensity={30}>
            <SuccessToastContainer>
               <SvgXml xml={successIco} />
               <SuccessToastText>{props.text1}</SuccessToastText>
            </SuccessToastContainer>
         </BlurWrapper>
      ),
   }
   return <Toast config={toastConfig} />
}

export default ToastMessage
