import React, { useEffect, useState,useCallback, use } from 'react'
import { data } from "../data/data";
import { AiOutlineEdit, AiOutlineUser } from 'react-icons/ai';
import { TbTrashX } from 'react-icons/tb';
import Head from 'next/head';
import Header from '../components/Header'
import axios from 'axios';
import DataTable from 'react-data-table-component';
import moment from 'moment';
import { showCreateNoticeModal, noticeData, jwtToken, loggedInState, environment } from '../recoil_state'
import CreateNoticeModal from '../components/CreateNoticeModal';
import { useRecoilState } from 'recoil';
import LoadingComponent from '../components/LoadingComponent';
import Swal from 'sweetalert2';

function Notices() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ records, setRecords ] = useState(data);
    const [showModal, setShowModal] = useRecoilState(showCreateNoticeModal);
    const [notice, setNotice] = useRecoilState(noticeData);
    const [ token, setToken] = useRecoilState(jwtToken);
    const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
    const [environmentValue, setEnvironmentValue] = useRecoilState(environment);
  
    const noticesUrl = environmentValue === 'dev' ?  "https://app.dev-api.qanvass.net/dev/notice" : "https://app.prod-api.qanvass.net/prod/notice";

    const handleButtonClick = (e, row) => {
        e.preventDefault();
        console.log("Row", row);
        console.log(e)
        setShowModal(true);
        setNotice(row)
    };

    const handleDelete = (e, row) => {
        e.preventDefault();
        console.log("Row", row);
        console.log(e)
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
          }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                await axios.delete(noticesUrl+'/'+row.uuid,{
                    headers: {
                      Authorization: 'Bearer ' + token
                    }
                  })
                  .then(({data})=>{
                    console.log("deleting")
                      console.log(data);
                      setShowModal(false);
                      getNotices();
                      setLoading(false);
                  }).catch((err)=>{
                      console.log(err);
                      setLoading(false);
                  }) 
              Swal.fire(
                'Deleted!',
                'Notice has been deleted successfully.',
                'success'
              )
            }
          }).catch((error)=>{
            console.log(error)
          
            Swal.fire(
                'Error!',
                'Something went wrong.',
                'error'
              )
          })
    }


   
    const columns = [
       {
           name: "TITLE",
           selector: row=> row.title,
           sortable: true,
           
       },
       {
           name: "DESCRIPTION",
           selector: row => row.description,
           sortable: true,
           
       },
       {
           name: "ACTIVE FROM",
           selector: row => moment(row.activeFrom).format('MMMM Do YYYY, h:mm:ss a'),
           
       },
       {
           name: "ACTIVE TO",
           selector: row => moment(row.activeTo).format('MMMM Do YYYY, h:mm:ss a'),
           sortable: true,
           
       },
       {
            name: "STATUS",
            selector: row => row.status,
            sortable: true,
            
        },
       {
            name: "CREATED AT",
            selector: row => moment(row.createdAt).format('MMMM Do YYYY, h:mm:ss a'),
            sortable: true,
            
            
       },
       {
        name: "ACTION",
        button: true,
        
        cell: (row) => (
           <div className='flex space-x-2'>
             <button
                className="bg-blue-800 rounded-md text-white p-2"
                onClick={(e) => handleButtonClick(e, row)}>
                <AiOutlineEdit />
            </button>
            <button
                className="bg-red-500 rounded-md text-white p-2"
                onClick={(e) => handleDelete(e, row)}>
                <TbTrashX />
            </button>
           </div>
            
        ),
    }
    ]
   
    function handleFilter(event){
       const value = event.target.value;
       // filter out all the records that do not match the search value
   
       const filteredData = data.filter(item => {
           if(item.firstName !==null){
               return item.firstName.toLowerCase().includes(value.toLowerCase());
           }
           
       });
       setRecords(filteredData);
    }
    
    const paginationComponentOptions = {
       rowsPerPageText: 'Rows Per Page',
       rangeSeparatorText: 'of',
       selectAllRowsItem: true,
       selectAllRowsItemText: 'All Users',
   };
   
    const getNotices = async () => { 
        await axios.get(noticesUrl+"?type=all")
            .then(({data})=>{
                setData(data.notices);
                setRecords(data.notices);
                setLoading(false);
                
            }).catch((err)=>{
                console.log(err);
                setLoading(false);
            }) 
    };
   
     // eslint-disable-next-line react-hooks/exhaustive-deps
     useEffect(  () => {
        if (!isLoggedIn) {
            window.location.href = '/'
          }else{
            getNotices();
          }
       
       
     // eslint-disable-next-line react-hooks/exhaustive-deps
     },[isLoggedIn, showModal]);
   
   
   
    return (
       <>
        <Head>
            <title>Harvast | Notices</title>
            <meta name="description" content="Generated by create next app" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="icon" href="/favicon.ico" />
        </Head>
        <main className='bg-gray-100 min-h-screen p-2'>
            <Header title={"Notices"}/>
            {
                
    
                <div className='p-4 bg-white mt-3'>
                    <div className="grid  justify-items-end p-2">
                            
                        <div className='flex items-center space-x-3'>
                            <button className={`p-2 text-sm ${loading ? 'bg-gray-500' :'bg-blue-500'} text-white rounded-md`} disabled={loading} onClick={()=>{setShowModal(true)}}>Create New</button> 
                            <input type="text" className="focus:outline-none border border-purple-500 p-2 rounded-md" disabled={loading} placeholder='Search by content' onChange={()=>handleFilter(event)} />
                        </div>
                    </div>
                    {
                        loading ? <LoadingComponent/>: 
                        <DataTable columns={columns} data={records} pagination paginationComponentOptions={paginationComponentOptions} fixedHeader/>
                    }
                    
                </div>
            }

            {
                showModal  ? <CreateNoticeModal /> : <></>
            }
            
        </main>
        </>
     )
}

export default Notices