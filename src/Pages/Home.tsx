import React from 'react'
import { useContext } from "react";
import { UserContext } from '../App';
import { create } from "zustand";
type Store = {
  count: number;
  inc: () => void;
  dec: ()=> void;
};
export const useStore = create<Store>((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
  dec: () => set((state) => ({ count: state.count - 1 })),
}));

const Home = () => {
  const user  = useContext(UserContext)
  const count = useStore((state) => state.count);
  const inc = useStore((state) => state.inc);
  const dec = useStore((state) => state.dec);
  
  return (
    <>
      <div>
        <h1>{user?.name}</h1>
        <h1>{user?.id}</h1>
        <h1>{user?.age}</h1>
      </div>
      <br />
      <br />
      <br />
      <br />
       <div>
        <button onClick={dec}>one down</button>
        <span className='mr-[20px] ml-[20px]'>{count}</span>
        <button onClick={inc}>one up</button>
      </div>
    </>
    
  )
}

export default Home

