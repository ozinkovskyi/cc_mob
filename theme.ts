import { DefaultTheme } from 'react-native-paper'

const theme = {
   ...DefaultTheme,
   colors: {
      ...DefaultTheme.colors,
      primary: '#63455D', // Your primary color
      accent: '#E65447', // Your accent color
      background: '#121212', // Background color
      surface: '#222222', // Surface color for elements like cards
      text: '#FFFFFF', // Main text color
      disabled: '#A8A8A8', // Color for disabled or inactive elements
      placeholder: '#A8A8A8', // Placeholder text color
      backdrop: '#121212', // Backdrop color
      // Add other colors from your palette as needed
   },
   roundness: 4, // Roundness for elements like buttons and cards
   // Add other global styles if needed
}

export default theme
