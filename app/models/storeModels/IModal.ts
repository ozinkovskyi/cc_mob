import { ModalType } from '../../../constants'

export interface IModalState {
   isVisible: boolean
   type: ModalType | null
   onPress: (() => void) | null
   text?: string | null
   title?: string | null
}