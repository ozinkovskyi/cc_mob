import { MD3LightTheme as DefaultTheme } from 'react-native-paper'

const colors = {
   ...DefaultTheme.colors,
   primary: '#FFFFFF',
   secondary: '#A8A8A8',
   error: '#DF2B26',
   accent: '#4C5578',
   accentSecondary: '#8B91CD',
   background: '#121212',
   surface: '#222222',
   surfaceSecondary: '#302F2F',
   onSurface: '#fff',
   text: '#FFFFFF',
   textSecondary: '#A8A8A8',
   disabled: '#A8A8A8',
   placeholder: '#363636',
   backdrop: '#121212', // ::TODO:: change to relevant color
   highlight: '#DDB416',
   warning: '#FA792F',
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
   extraBold: {
      fontFamily: 'Manrope-ExtraBold',
      fontWeight: 800,
      color: colors.text,
   },
}

const typography = {
   headline1: {
      fontFamily: 'Manrope-Bold',
      fontSize: 28,
      color: colors.text,
   },
   headline2: {
      fontFamily: 'Manrope-Bold',
      fontSize: 22,
      color: colors.text,
   },
   headline3: {
      fontFamily: 'Manrope-Bold',
      fontSize: 20,
      color: colors.text,
   },
   body1: {
      fontFamily: 'Manrope-Regular',
      fontSize: 17,
      color: colors.text,
   },
   body2: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      color: colors.text,
   },
   body3: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      color: colors.text,
   },
   body4: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      color: colors.textSecondary,
   },
   body5: {
      fontFamily: 'Manrope-Regular',
      fontSize: 16,
      color: colors.text,
   },
   body6: {
      fontFamily: 'Manrope-Regular',
      fontSize: 12,
      color: colors.text,
   },
   body7: {
      fontFamily: 'Manrope-Regular',
      fontSize: 10,
      color: colors.textSecondary,
   },
}

const theme = {
   ...DefaultTheme,
   roundness: 14,
   colors,
   fonts,
   typography,
}

export default theme
