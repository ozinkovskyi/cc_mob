import { DefaultTheme } from 'react-native-paper'

const colors = {
   ...DefaultTheme.colors,
   primary: '#FFFFFF',
   secondary: '#A8A8A8',
   error: '#DF2B26',
   accent: '#63455D',
   background: '#121212',
   surface: '#222222',
   surfaceSecondary: '#302F2F',
   text: '#FFFFFF',
   textSecondary: '#A8A8A8',
   disabled: '#A8A8A8',
   placeholder: '#363636',
   backdrop: '#121212', // ::TODO:: change to relevant color
}

const fonts = {
   ...DefaultTheme.fonts,
   thin: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,
   },
   light: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,
   },
   regular: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,
      fontWeight: 400,

   },
   medium: {
      fontFamily: 'Manrope-Medium',
      color: colors.text,
      fontWeight: 500,
   },
   semiBold: {
      fontFamily: 'Manrope-SemiBold',
      fontWeight: 600,
      color: colors.text,
   },
   bold: {
      fontFamily: 'Manrope-Bold',
      fontWeight: 700,
      color: colors.text,
   },
}

const typography = {
   headline1: {
      fontFamily: 'Manrope-Bold',
      fontSize: 28,
      lineHeight: 35,
      color: colors.text,
   },
   headline2: {
      fontFamily: 'Manrope-Bold',
      fontSize: 28,
      lineHeight: 36,
      color: colors.text,
   },
   body1: {
      fontFamily: 'Manrope-Regular',
      fontSize: 17,
      lineHeight: 24,
      color: colors.text,
   },
   body2: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      lineHeight: 22,
      color: colors.text,
   },
   body3: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      lineHeight: 22,
      color: colors.text,
   },
   body4: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      lineHeight: 22,
      color: colors.textSecondary,
   }
}


const theme = {
   ...DefaultTheme,
   roundness: 4, // Roundness for elements like buttons and cards
   colors,
   fonts,
   typography
}

export default theme
