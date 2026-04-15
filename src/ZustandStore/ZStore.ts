import { create } from 'zustand'
export interface IDataZ{
    id: number
    name: string
    age : number
    status : boolean
}

export interface CounterState {
  data: IDataZ[]
}
const useStore = create((set) => ({
  count: 1,
  

  
}))






    