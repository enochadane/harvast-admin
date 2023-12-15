import { noticeData, showCreateNoticeModal, jwtToken } from '@/recoil_state';
import axios from 'axios';
import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { useRecoilState } from 'recoil';
import Swal from 'sweetalert2';
import LoadingComponent from './LoadingComponent';

function CreateNoticeModal() {

    const [showModal, setShowModal] = useRecoilState(showCreateNoticeModal);
    const [token, setToken] = useRecoilState(jwtToken);
    const [notice, setNotice] = useRecoilState(noticeData);
    const [mode, setMode] = useState("create");

    const [uuid, setUuid] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [activeFrom, setActiveFrom] = useState("");
    const [activeTo, setActiveTo] = useState("");
    const [status, setStatus] = useState("");
    const [createdAt, setCreatedAt] = useState("");
    const [loading, setLoading] = useState(false);
    const [environmentValue, setEnvironmentValue] = useRecoilState(environment);

    const noticeUrl = environmentValue === 'dev' ? "https://app.dev-api.qanvass.net/dev/notice" : "https://app.prod-api.qanvass.net/prod/notice";

    useEffect(()=>{
        console.log("Notice", notice)
        if(notice.uuid){
            setMode("edit")
            setUuid(notice.uuid)
            setTitle(notice.title)
            setDescription(notice.description)
            setActiveFrom(moment(notice.activeFrom).format('YYYY-MM-DD'))
            setActiveTo(moment(notice.activeTo).format('YYYY-MM-DD'))
            setStatus(notice.status)
          
        }
    },[notice]);

    const actionButton=async()=>{
      console.log("clicked");
      // validate if title and description are set
      if(title.trim() === ''){
        alert("Please enter valid title");
        return;
      }else if(description.trim() === ''){
        alert("please enter valid description")
        return;
      }
      if(activeFrom === ''){
        alert("Please enter valid active from date")
        return;
      }else if(activeTo === ''){
        alert("please enter valid active to date")
        return;
      }
      let stat = status.trim() === "" ? "active" : status;

      if(mode === "create"){
        await axios.put(noticeUrl,{
          title: title,
          description: description,
          activeFrom: activeFrom,
          activeTo: activeTo,
          status: stat,
        },{
          headers: {
            Authorization: 'Bearer ' + token
          }
        })
        .then(({data})=>{
          console.log("creating")
            console.log(data);
            Swal.fire({
              position: 'top-end',
              title: 'Notice has been created successfully',
              icon: 'success',
              showConfirmButton: false,
              timer: 1500
            })
            setShowModal(false);
            setNotice({});
            
        }).catch((err)=>{
            console.log(err);
            Swal.fire({
              position: 'top-end',
              title: 'An error occurred while creating notice ',
              icon: 'error',
              showConfirmButton: false,
              timer: 1500
            })
            setLoading(false);
        }) 
      }else{
        await axios.put(noticeUrl,{
          uuid: uuid,
          title: title,
          description: description,
          activeFrom: activeFrom,
          activeTo: activeTo,
          status: stat,
        },{
          headers: {
            Authorization: 'Bearer ' + token
          }
        })
        .then(({data})=>{
          console.log("updating")
            console.log(data);
            setShowModal(false);
            setNotice({});
           
            setLoading(false);
        }).catch((err)=>{
            console.log(err);
            Swal.fire({
              position: 'top-end',
              title: 'An error occurred while creating notice ',
              icon: 'error',
              showConfirmButton: false,
              timer: 1500
            })
            setLoading(false);
        }) 
      }
     
    }

   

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
                  {
                      mode === "create" ? <p className='text-lg font-bold'>Create Notice</p> : <p className='text-lg font-bold'>Edit Notice</p>
                  }
                  
                </div>
               <div className='pb-2 flex flex-col'>
                <p className='text-sm text-gray-500'>Title</p>
                <input type="text" placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" name="title" defaultValue={title}  onChange={ (e)=> setTitle(e.target.value) }/>
               </div>
               <div className='pb-2 flex flex-col'>
                <p className="text-sm text-gray-500">Description</p>
                <textarea type="text" rows={4} placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" defaultValue={description}  onChange={ (e)=> setDescription(e.target.value) }/>
               </div>
               <div className='pb-2 flex flex-col'>
                <p className="text-sm text-gray-500">Status</p>
                <select name="" id="" className='flex-grow border border-gray-200 focus:outline-none rounded-md p-2' value={status} onChange={ (e)=>setStatus(e.target.value)  } >
                  <option value="" disabled>Select</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
               </div>
                <div className='pb-2 flex items-center justify-between space-x-3 '>
                  <div className="flex flex-col items-center ">
                     <p className="text-sm text-gray-500">Active From</p>
                    <input type="date" placeholder='' className="flex-1 border border-gray-200 focus:outline-none rounded-md p-2" value={activeFrom} onChange={ (e)=>setActiveFrom(e.target.value) } />
                  </div>

                  <div className="flex flex-col items-center">
                    <p className="text-sm text-gray-500">Active To</p>
                    <input type="date" placeholder='' className="flex-grow border border-gray-200 focus:outline-none rounded-md p-2" value={activeTo} onChange={ (e)=>setActiveTo(e.target.value) } />
                  </div>
                </div>
            </div>
          </div>
        </div>
        {
          loading ? <LoadingComponent /> :
          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button type="button" className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:ml-3 sm:w-auto" onClick={()=>actionButton()}>
              {
                  mode === "create" ? "Create" : "Update"
              }
            </button>
            <button type="button" className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-200 sm:mt-0 sm:w-auto"
            onClick={()=>setShowModal(false)}>Cancel</button>
          </div>

        }
      </div>
    </div>
  </div>
</div>
  )
}

export default CreateNoticeModal