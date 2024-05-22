import { Text } from 'react-native'
import theme from '../../theme'

export const highlightSearchText = (text, highlight) => {
   if (!highlight || !text) return <Text>{text}</Text>

   const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
   return (
      <Text>
         {parts.map((part, i) =>
            part.toLowerCase() === highlight.toLowerCase() ? (
               <Text
                  key={i}
                  style={{ backgroundColor: theme.colors.highlight }}
               >
                  {part}
               </Text>
            ) : (
               part
            )
         )}
      </Text>
   )
}
