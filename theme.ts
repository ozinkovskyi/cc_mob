import { DefaultTheme } from 'react-native-paper'

const colors = {
   ...DefaultTheme.colors,
   black: { primary: '#121212', secondary: '#222222' },
   gray: { primary: '#302F2F', secondary: '#363636' },
   white: { primary: '#FFFFFF', secondary: '#A8A8A8' },
   primary: '#FFFFFF', // Your primary color
   error: '#E65447',
   accent: '#63455D', // Your accent color
   background: '#121212', // Background color
   surface: '#222222', // Surface color for elements like cards
   text: '#FFFFFF', // Main text color
   disabled: '#A8A8A8', // Color for disabled or inactive elements
   placeholder: '#A8A8A8', // Placeholder text color
   backdrop: '#121212', // Backdrop color
}

const fonts = {
   ...DefaultTheme.fonts,
   regular: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,
      
   },
   medium: {
      fontFamily: 'Manrope-Medium',
      color: colors.text,

   },
   light: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,

   },
   thin: {
      fontFamily: 'Manrope-Regular',
      color: colors.text,

   },
   bold: {
      fontFamily: 'Manrope-Bold',
      color: colors.text,

   },
   semiBold: {
      fontFamily: 'Manrope-SemiBold',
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
      fontSize: 16,
      lineHeight: 24,
      color: colors.text,
   },
   body2: {
      fontFamily: 'Manrope-Regular',
      fontSize: 14,
      lineHeight: 22,
      color: colors.text,
   },
}


const theme = {
   ...DefaultTheme,
   roundness: 4, // Roundness for elements like buttons and cards
   colors,
   fonts,
   typography
}

export default theme
