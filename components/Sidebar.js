import React, { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image';
import { RxSketchLogo, RxDashboard, RxPerson } from 'react-icons/rx';
import { FiSettings } from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { useRecoilState, useRecoilValue } from 'recoil';
import { loggedInState } from '@/recoil_state';


const Sidebar = ({children}) => {

    const [loggedInValue, setLoggedInValue] = useRecoilState(loggedInState);

    console.log("recoil value");
    console.log(loggedInValue);
    
    // solving hydration issue
    const [hasMounted, setHasMounted] = React.useState(false);
    useEffect(()=>{
        setHasMounted(true);
    },[]);
    if(!hasMounted){
        return null;
    }
    
  return (
    <div className=' flex'>
        <div className={ loggedInValue ? `w-20 sm:w-40 border-r-[1px]  h-screen p-4 bg-white  flex flex-col justify-between `: ``   }>
        
            <div className={loggedInValue ? ` flex flex-col items-center `: `hidden`}>
                <Link href='/dashboard'>
                    <div className='flex space-x-2 items-center bg-purple-800 text-white p-3 rounded-lg'>
                        <RxSketchLogo size={20} />
                        <p className='hidden sm:inline-flex'>Dashboard</p>
                    </div>
                </Link>

                <span className='border-b-[1px] border-gray-200 w-full p-2'></span>

                <Link href='/dashboard'>
                    <div className='bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg inline-block'>
                        <RxDashboard size={20} />
                    </div>
                </Link>

                <Link href='/customers'>
                    <div className='bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg inline-block'>
                        <RxPerson size={20} />
                    </div>
                </Link>

                <Link href='/orders'>
                    <div className='bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg inline-block'>
                        <HiOutlineShoppingBag size={20} />
                    </div>
                </Link>

                <Link href='/dashboard'>
                    <div className='bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg inline-block'>
                        <FiSettings size={20} />
                    </div>
                </Link>
            </div>
        </div>

        <main className={loggedInValue ? `ml-20 w-full` : `w-full` }>{children}</main>
    </div>
  )
}

export default Sidebar