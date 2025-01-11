import React from 'react'
import Toast from 'react-native-toast-message'
import { SvgXml } from 'react-native-svg'
import {
   BlurWrapper,
   ErrorToastText,
   ToastContainer,
   ToastText,
   WarnToastText,
} from './styled'
import { errorIco, successIco, warnIco } from '../Svg/SvgIcons'

const ToastMessage = () => {
   const toastConfig = {
      success: props => (
         <BlurWrapper intensity={30}>
            <ToastContainer>
               <SvgXml xml={successIco} />
               <ToastText>{props.text1}</ToastText>
            </ToastContainer>
         </BlurWrapper>
      ),
      error: props => (
         <BlurWrapper intensity={30}>
            <ToastContainer type="error">
               <SvgXml xml={errorIco} />
               <ErrorToastText>{props.text1}</ErrorToastText>
            </ToastContainer>
         </BlurWrapper>
      ),
      warning: props => (
         <BlurWrapper intensity={30}>
            <ToastContainer type="warning">
               <SvgXml xml={warnIco} />
               <WarnToastText>{props.text1}</WarnToastText>
            </ToastContainer>
         </BlurWrapper>
      ),
   }

   return <Toast config={toastConfig} />
}

export default ToastMessage
