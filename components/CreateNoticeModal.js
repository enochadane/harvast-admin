import { showCreateNoticeModal } from '@/recoil_state';
import React from 'react'
import { useRecoilState } from 'recoil';

function CreateNoticeModal() {

    const [showModal, setShowModal] = useRecoilState(showCreateNoticeModal);

  return (
    <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">

    {/* Background backdrop, show/hide based on modal state.

    Entering: "ease-out duration-300"
      From: "opacity-0"
      To: "opacity-100"
    Leaving: "ease-in duration-200"
      From: "opacity-100"
      To: "opacity-0" */}
  
  <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>

  <div className="fixed inset-0 z-10 overflow-y-auto">
    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
      {/*  Modal panel, show/hide based on modal state.

        Entering: "ease-out duration-300"
          From: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          To: "opacity-100 translate-y-0 sm:scale-100"
        Leaving: "ease-in duration-200"
          From: "opacity-100 translate-y-0 sm:scale-100"
          To: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" */}
      <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div className="sm:flex sm:items-start">
            <div className='flex flex-col  w-full'>
                <div className='pb-2'>
                    <p>Create Notice</p>
                </div>
               <div className='pb-2 flex flex-col'>
                <p className='text-sm text-gray-500'>Title</p>
                <input type="text" placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" />
               </div>
               <div className='pb-2 flex flex-col'>
                <p className="text-sm text-gray-500">Description</p>
                <textarea type="text" rows={4} placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" />
               </div>
               <div className='pb-2 flex flex-col'>
                <p className="text-sm text-gray-500">Status</p>
                <select name="" id="">
                    <option value=""></option>
                    <option value=""></option>
                </select>
                <input type="text" placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" />
               </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
          <button type="button" className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto">Deactivate</button>
          <button type="button" className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
          onClick={()=>setShowModal(false)}>Cancel</button>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default CreateNoticeModal