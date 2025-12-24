export interface IService {
    id: number
    title: string
    price: number
}

export type ISelected = IService & { quantity: number }
