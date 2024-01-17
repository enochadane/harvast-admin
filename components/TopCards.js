import React from 'react'

const TopCards = ({totalUsers,usersThisMonth, allTeams, doorsKnocked, leads}) => {

  const formatNumber = (number)=>{
    if(number !== undefined)
      return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  const navigateToTeams=()=>{
    window.location.href='/teams'
  }
  return (
    <div className="grid lg:grid-cols-5 gap-4 p-4">
      <div className="lg:col-span-2 col-span-1 bg-white flex justify-between w-full border p-4 rounded-lg">

        <div className='flex flex-col w-full pb-4'>
          <p className='text-2xl font-bold'>{formatNumber(totalUsers)}</p>
          <p className='text-gray-600'>Total Users</p>
        </div>
        {/* <p className='bg-green-200 flex justify-center items-center p-2 rounded-lg'><span>+20%</span></p> */}
      </div>
      <div className="lg:col-span-2 col-span-1 bg-white flex justify-between w-full border p-4 rounded-lg hover:cursor-pointer" onClick={()=>navigateToTeams()}>
        <div className='flex flex-col w-full pb-4'>
          <p className='text-2xl font-bold'>{formatNumber(allTeams)}</p>
          <p className='text-gray-600'>Total Teams</p>
          
        </div>
        {/* <p className='bg-green-200 flex justify-center items-center p-2 rounded-lg'><span>+18%</span></p> */}
      </div>
      <div className=" col-span-1 bg-white flex justify-between w-full border p-4 rounded-lg">
        <div className='flex flex-col w-full pb-4'>
          <p className='text-2xl font-bold'> {formatNumber(leads)} </p>
          <p className='text-gray-600'>No Of Leads Generated</p>
        </div>
        {/* <p className='bg-green-200 flex justify-center items-center p-2 rounded-lg'><span>+18%</span></p> */}
      </div>
      <div className=" col-span-1 bg-white flex justify-between w-full border p-4 rounded-lg">
        <div className='flex flex-col w-full pb-4'>
          <p className='text-2xl font-bold'>{formatNumber(usersThisMonth)}</p>
          <p className='text-gray-600'>New Users This Month</p>
        </div>
        {/* <p className='bg-green-200 flex justify-center items-center p-2 rounded-lg'><span>+18%</span></p> */}
      </div>
      <div className=" col-span-1 bg-white flex justify-between w-full border p-4 rounded-lg">
        <div className='flex flex-col w-full pb-4'>
          <p className='text-2xl font-bold'>{formatNumber(doorsKnocked)}</p>
          <p className='text-gray-600'>Doors Knocked</p>
        </div>
        {/* <p className='bg-green-200 flex justify-center items-center p-2 rounded-lg'><span>+18%</span></p> */}
      </div>
    
    </div>
  )
}

export default TopCards