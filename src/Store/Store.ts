import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'


export interface IData{
    id: number
    name: string
    about : string
    age : number
    status : boolean
}

export interface CounterState {
  data: IData[]
}

const initialState: CounterState = {
  data : [
    {
        id : 1,
        name : "Dzdak",
        about : "Dzdak is a vor  who brings fear",
        age : 19,
        status : true
    }
  ]
}

export const StoreSlice = createSlice({
  name: 'Store',
  initialState,
  reducers: {
    delData : (state, action)=>
    {
        state.data = state.data.filter((el)=>el.id!=action.payload)
    },
    addData: (state, action)=>
    {
        state.data.push(action.payload)

    },
    editData: (state, action) => {
    const user = state.data.find((el) => el.id == action.payload.id);
    if (user) {
      user.name = action.payload.name;
      user.about = action.payload.about;
      user.age = action.payload.age
      user.status = action.payload.status
    }
  }
    
  },
})


export const { delData, addData, editData } = StoreSlice.actions

export default StoreSlice.reducer









    