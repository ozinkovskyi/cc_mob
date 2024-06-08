import React from 'react'
import PaginationDot from 'react-native-animated-pagination-dot'
import theme from '../../../../../theme'

interface Props {
   curPage: number
}
const GuidedTourDotPagination: React.FC<Props> = ({ curPage }) => {
   return (
      <PaginationDot
         inactiveDotColor={theme.colors.textSecondary}
         activeDotColor={theme.colors.text}
         curPage={curPage}
         maxPage={3}
      />
   )
}

export default GuidedTourDotPagination
