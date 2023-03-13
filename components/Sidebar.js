import React, { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image';
import { RxSketchLogo, RxDashboard, RxPerson } from 'react-icons/rx';
import { FiLogOut } from 'react-icons/fi';
import { BiMessageSquareEdit } from 'react-icons/bi';
import { useRecoilState, useRecoilValue } from 'recoil';
import { loggedInState } from '@/recoil_state';


const Sidebar = ({children}) => {

    const [loggedInValue, setLoggedInValue] = useRecoilState(loggedInState);
    
    // solving hydration issue
    const [hasMounted, setHasMounted] = React.useState(false);
    useEffect(()=>{
        setHasMounted(true);
    },[]);
    if(!hasMounted){
        return null;
    }

    function logout(){
        console.log("clicked");
        setLoggedInValue(false);
        // redirect to /index page
        window.location.href = '/';
    }

  return (
    <div className=' flex'>
        <div className={ loggedInValue ? `w-20 sm:w-40 border-r-[1px]  h-screen p-4 bg-white  flex flex-col justify-between `: ``   }>
        
            <div className={loggedInValue ? ` flex flex-col  `: `hidden`}>
                <Link href='/dashboard'>
                    <div className='flex space-x-2 items-center bg-purple-800 text-white p-3 rounded-lg text-left'>
                        <RxSketchLogo size={20} />
                        <p className='hidden sm:inline-flex'>Harvast</p>
                    </div>
                </Link>

                <span className='border-b-[1px] border-gray-200 w-full p-2'></span>

                <Link href='/dashboard'>
                    <div className='flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg'>
                        <RxDashboard size={20} />
                        <p className='hidden sm:inline-flex'>Dashboard</p>
                    </div>
                </Link>

                <Link href='/users'>
                    <div className='flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg w-full '>
                        <RxPerson size={20} />
                        <p className='hidden sm:inline-flex'>Users</p>
                    </div>
                </Link>

                <div className='flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg w-full '>
                    <BiMessageSquareEdit size={20} />
                    <p className='hidden sm:inline-flex'>Notices</p>
                </div>
        

                
                <div className='flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ' onClick={()=>logout()}>
                    <FiLogOut size={20} />
                    <p className='hidden sm:inline-flex'>Logout</p>
                </div>
                
            </div>
        </div>

        <main className={loggedInValue ? ` w-full` : `w-full` }>{children}</main>
    </div>
  )
}

export default Sidebar