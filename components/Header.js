import React from 'react'
import { environment,loggedInState,jwtToken } from '../recoil_state'
import { useRecoilState } from 'recoil';
import Swal from 'sweetalert2';

const Header = ({title}) => {

  const [env, setEnv] = useRecoilState(environment)
  const [loggedIn, setLoggedInValue] = useRecoilState(loggedInState)
  const [token, setJwtTokenValue] = useRecoilState(jwtToken)

  const changeEnvironment = () => {

    Swal.fire({
      title: 'Are you sure?',
      text: "You this will change the environment and log you out",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, change!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        if(env === 'dev'){
          setEnv('prod')

        }else{
          setEnv('dev')
        }
        setLoggedInValue(false);
        setJwtTokenValue('');
        // redirect to /index page
        window.location.href = '/';
      }
    })

   
  }
  

  return (
    <div className="grid grid-cols-2 w-full md:flex justify-between px-4 pt-4">
        <div>
          <h2>{title}</h2>
        </div>

        <div className='flex space-x-2 text-sm items-center'>
          <p className=''>Env: </p>
          <p className={` ${env === 'dev' ? 'bg-blue-300' : 'bg-red-500' } p-1 text-white rounded-md cursor-pointer`} onClick={()=>changeEnvironment()}>{env}</p>
        </div>

       <div>
        <h2>Welcome Back, Admin</h2>
       </div>
    </div>
  )
}

export default Header