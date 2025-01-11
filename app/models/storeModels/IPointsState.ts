import { POINTS_PURCHASE_OPTIONS } from '../../../constants'

export type PointsPurchaseOption =
   (typeof POINTS_PURCHASE_OPTIONS)[keyof typeof POINTS_PURCHASE_OPTIONS]

export interface IPointsState {
   loading: boolean
   error: string | null
   balance: number | null
   selectedPointsType: PointsPurchaseOption | null
   callback: (() => void) | null
}
