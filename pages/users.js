import React, { useEffect, useState, } from 'react'
import { data } from "../data/data";
import { FiEdit } from 'react-icons/fi';
import { BsThreeDotsVertical} from 'react-icons/bs';
import Head from 'next/head';
import Header from '../components/Header'
import axios from 'axios';
import DataTable from 'react-data-table-component';
import moment from 'moment';
import LoadingComponent from '@/components/LoadingComponent';
import { useRecoilState } from 'recoil';
import { environment, loggedInState } from '@/recoil_state';
import Swal from 'sweetalert2';

 // A debounce function that delays the execution of a function
 const debounce = (func, delay) => {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};


function Users() {
    const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ records, setRecords ] = useState(data);
    const [env, setEnv] = useRecoilState(environment);

    const [row, setRow] = useState({});
    
    const [ uuid, setUuid ] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [perPage, setPerPage] = useState(20);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [ totalRows, setTotalRows ] = useState(0);
    const [ sortOrder, setSortOrder ] = useState('DESC');


  const agentsUrl = env === 'dev' ? "https://app.dev-api.qanvass.net/dev/list-agents" : "https://app.prod-api.qanvass.net/prod/list-agents";

  const handlePageChange = page => {
    getUsers(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    getUsers(page, newPerPage);
    setPerPage(newPerPage);
  };

  const columns = [
    {
      name: '#',
      cell: (row, index) => <>{index+1}</>,
      width: '60px',
      sortable: false
    },
    {
      name: "First Name",
      selector: row=> row.firstName ,
      sortable: false,
      customValue: "firstName"
  },
    {
        name: "Last Name",
        selector: row=> row.lastName,
        sortable: false,
        customValue: "lastName"
    },
    {
        name: "Email",
        selector: row => row.email,
        sortable: false,
        width: '210px',
        customValue: "email"
    },
    {
        name: "Phone Number",
        selector: row => row.phone,
        width: '200px',
        customValue:"phone"
    },
    {
        name: "App Version",
        selector: row => row.appVersion,
        sortable: false,
        customValue: "appVersion"
    },
    {
        name: "Has BugSee",
        selector: row => row.hasBugsee ? "Yes" : "No",
        sortable: false,
        width: '130px',
        customValue: "hasBugsee"
    },
    {
        name: "Has MapClustering",
        selector: row => row.hasMapClustering ? "Yes" : "No",
        sortable: false,
        width: '160px',
        customValue: "hasMapClustering"
    },
    {
        name: "Doors Knocked",
        selector: row => row.doors_knocked,
        sortable: false,
        width: '140px',
        customValue: "doors_knocked"
    },
    {
        name: "Leads",
        selector: row => row.leads,
        sortable: false,
        width: '100px',
        customValue: "leads"
    },
    {
      name: "Lead Efficiency",
      selector: row => row.lead_efficiency,
      sortable: false,
      width: '150px',
      customValue: "lead_efficiency"
    },
    
    {
        name: "Last Activity Date",
        selector: row => row.lastActivityDate,
        sortable: false,
        width: '200px',
        customValue: "lastActivityDate"
    },
    {
        name: "Date Joined",
        selector: row => moment(row.createdAt).format('MMMM Do YYYY, h:mm:ss a'),
        sortable: false,
        width: '220px',
        customValue: "createdAt"
    },
    {
        cell: row => <div className="flex justify-center" onClick={(e)=> handleButtonClick(e,row)} ><FiEdit className="text-2xl text-purple-500 cursor-pointer" /></div>,
        button: true,
        ignoreRowClick: true,
    }
 ]

 // The debounced version of handleFilter
 const debouncedHandleFilter = debounce(handleFilter, 300); // Adjust the delay as needed (e.g., 300 milliseconds)

 const handleChange = (event) => {
  const value = event.target.value;
  // Trigger the debounced handleFilter function
  if(value.length ==0){
    getUsers(1, 20);
    return;
  }
  if(value.length < 3){
    return;
  }
  debouncedHandleFilter(value);
};

 async function handleFilter(value){
    // const value = event.target.value;
    // filter out all the records that do not match the search value
    await axios.get(agentsUrl+`?page=1&pageSize=20&search=${value}`)
      .then(({data})=>{
          console.log(data);
          setData(data.agents);
          setRecords(data.agents);
          setLoading(false);
          setTotalPages(data.totalPages)
          setTotalRows(data.totalAgents);
      }).catch((err)=>{
          console.log(err);
      }) 
    // const filteredData = data.filter(item => {
    //     if(item.firstName !==null){
    //         return item.firstName.toLowerCase().includes(value.toLowerCase());
    //     }
        
    // });
    // setRecords(filteredData);
 }




 const handleButtonClick = (e, row) => {
    e.preventDefault();
    console.log(row);
    setRow(row);
    setOpenModal(true);
};



// const debouncedHandleSort = async (column)=>{
//   const { customValue } = column;
//   const newSortOrder = sortOrder === 'asc' ? 'DESC' : 'ASC';
//   setSortOrder(newSortOrder);

//   console.log(newSortOrder);
//   console.log(customValue);

//   // await getUsers(currentPage, perPage, customValue, newSortOrder)

// }
let debouncedHandleSort;

  const handleSort = (column) => {
    // if (debouncedHandleSort) {
    //   console.log('canceled')
    //   // Cancel the previous debounced call
    //   clearTimeout(debouncedHandleSort);
    //   return null;
    // }

    // Reassign the debounced function to cancel the previous call
    debouncedHandleSort = debounce(async () => {
      const { customValue } = column;
      const newSortOrder = sortOrder === 'ASC' ? 'DESC' : 'ASC';
      setSortOrder(newSortOrder);
      
      console.log(sortOrder);

      console.log(newSortOrder);
      console.log(customValue);

      await getUsers(currentPage, perPage, customValue, newSortOrder);
    }, 300);

    // Trigger the debounced function
    debouncedHandleSort();
  };

const getUsers = async (page, size = perPage, sortField='createdAt', sortOrder='DESC') => { 
    await axios.get(agentsUrl+`?page=${page}&pageSize=${size}&sortField=${sortField}&sortOrder=${sortOrder}`)
        .then(({data})=>{
            console.log(data);
            setData(data.agents);
            setRecords(data.agents);
            setLoading(false);
            setTotalPages(data.totalPages)
            setTotalRows(data.totalAgents);
        }).catch((err)=>{
            console.log(err);
        }) 
};

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = '/'
    }else{
        getUsers(1, 20, 'createdAt', 'DESC');
    }
    return () => {
      clearTimeout(debouncedHandleFilter);
      
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn,environment])

  

  return (
    <>
    <Head>
        <title>Harvast | Users</title>
        <meta name="description" content="Users List" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
    </Head>
    <main className='bg-gray-100 min-h-screen p-2'>
        <Header title={"Users"}/>
        {
            loading ?  <LoadingComponent/> :

            <div className='p-4 bg-white mt-4'>
                <div className="grid justify-items-end p-2">
                    <input type="text" className="focus:outline-none border border-purple-500 p-2 rounded-md w-52" placeholder='Search (min characters 3)' onChange={()=>handleChange(event)} />
                </div>
                <DataTable 
                  // columns={columns}
                  onSort={handleSort}
                  sortServer={true}
                  columns={columns.map((column) => ({
                    ...column,
                    sortable: true,
                    // sortFunction: () => {
                      
                    //  return handleSort(column)
                    //   // debouncedHandleSort(column);
                      
                    // },
                  }))}
                 data={records} pagination
                //  paginationComponentOptions={paginationComponentOptions} 
                paginationServer paginationTotalRows={totalRows} 
                paginationPerPage={perPage} 
                paginationRowsPerPageOptions={[20,50,100,200]}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
                 fixedHeader/>
        </div>
        }
        
    </main>
    <Modal isOpen={openModal} onClose={() => setOpenModal(false)} row={row} getUsers={getUsers} />
   

   </>
  )
}

const Modal = ({ isOpen, onClose, row, getUsers }) => {
    const [hasBugSee, setHasBugSee] = useState(row.hasBugsee == true ?  'true' : 'false');
    const [hasMapClustering, setHasMapClustering] = useState(row.hasMapClustering == true ?  'true'   : 'false' );
    const [ selectedUid] = useState(row.uuid);
    const [env, setEnv] = useRecoilState(environment)

    const handleSave = () => {
      // Save the data here
      console.log(hasBugSee);
      console.log(hasMapClustering);

      if(hasBugSee == null || hasMapClustering == null){
        alert('Please select a value');
        return;
     }

     updateUser();
      
      onClose();
    };

    const updateUser = async () => {
        const url = env === 'dev' ? "https://app.dev-api.qanvass.net/dev/agent" : "https://app.prod-api.qanvass.net/prod/agent";
        const data = {
            hasBugsee: hasBugSee == 'true' ? true : false,
            hasMapClustering: hasMapClustering == 'true' ? true : false,
            phone: row.phone
        }
        await axios.put(url,data)
            .then(({data})=>{
                console.log(data);
                setHasBugSee(false);
            setHasMapClustering(false);

            getUsers(1, 20);
            Swal.fire(
                'Updated!',
                'User data successfully updated.',
                'success'
              )
            }).catch((err)=>{
                console.log(err);
            })
        }
  
    if (!isOpen) return null;
  
    return (
      <div className="fixed z-10 inset-0 overflow-y-auto">
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
          </div>
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 pb-5 pt-5"> Edit {row.firstName} {row.lastName}&lsquo;s data</h3>
                  <div className="mt-2 w-full">
                    <label className="block text-sm font-medium text-gray-700 pb-3">Has Bug See</label>
                    <select name="" id="" value={hasBugSee} onChange={e => setHasBugSee(e.target.value)} 
                    className="mt-1 block w-full rounded-md border-gray-500 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 ">
                       
                        <option value="true">True</option>
                        <option value="false">False</option>
                    </select>
                    <label className="block mt-4 text-sm font-medium text-gray-700 pb-3 pt-5">Has Map Clustering</label>
                    <select name="" id="" value={hasMapClustering} onChange={e => setHasMapClustering(e.target.value)}
                        className="block mt-4 text-sm font-medium text-gray-700 w-full">
                        <option value="true">True</option>
                        <option value="false">False</option>
                    </select>
                   
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                onClick={handleSave}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Save
              </button>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    };

export default Users

// get server side props
// export async function getServerSideProps(context) {
//     const res = await fetch('https://app.dev-api.qanvass.net/dev/list-agents')
//     const data = await res.json()
    
//     return {
//         props: {
//             users: data
//         }
//     }
// }