import React from 'react'
import { data } from "../data/data";
import { AiOutlineUser } from 'react-icons/ai';

function RecentUsers() {
  return (
    <div className="w-full col-span-1 relative lg:h-[70vh] h-[50vh] m-auto p-4 border rounded-lg bg-white overflow-scroll" >
      <h1>Recent 10 Users</h1>
      <ul>
        {
          data.map((user, id) => (
            <li key={id} className="bg-gray-50 hover:bg-gray-100 rounded-lg my-3 p-2 flex items-center cursor-pointer">
              <div className='bg-purple-100 rounded-lg p-3'>
                <AiOutlineUser className="text-2x text-purple-800" />
              </div>
              <div className='flex flex-1 justify-between items-center pl-2 pr-2'>
                <div>
                  <p className='text-gray-600 text-sm'>{user.name.first} {user.name.last}</p> 
                </div>
                <div >
                  <p className='text-xs text-gray-600'>{user.date}</p>
                </div>
              </div>
            </li>
          ))
        }
              

      </ul>

    </div>
  )
}

export default RecentUsers