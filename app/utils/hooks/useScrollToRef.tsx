import React, { useCallback, useRef } from 'react'
import { findNodeHandle, ScrollView } from 'react-native'

export const useScrollToRef = (): {
   createRef: (id: string) => any
   scrollToRef: (scrollViewRef: React.RefObject<ScrollView>, id: string) => void
} => {
   const elementRefs = useRef<{ [key: string]: any }>({})

   const createRef = useCallback((id: string) => {
      if (!elementRefs.current[id]) {
         elementRefs.current[id] = React.createRef()
      }
      return elementRefs.current[id]
   }, [])

   const scrollToRef = useCallback(
      (scrollViewRef: React.RefObject<ScrollView>, id: string) => {
         const nodeHandle = findNodeHandle(elementRefs.current[id]?.current)
         if (nodeHandle && scrollViewRef.current) {
            scrollViewRef.current.scrollResponderScrollNativeHandleToKeyboard(
               nodeHandle,
               0,
               true
            )
         }
      },
      []
   )

   return { createRef, scrollToRef }
}
