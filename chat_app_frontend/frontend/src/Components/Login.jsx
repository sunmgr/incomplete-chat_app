

import React from 'react'
import { useState } from 'react';
import {TextField,Button} from '@mui/material';
import { Link } from 'react-router-dom';

 function Login() {
    const BASE_URL = "http://localhost:8000";
    const [formData,setFormData] = useState({
        "email":"",
        "password":""
    })
    const handleFormSubmit = () => {
        fetch(`${BASE_URL}/login/`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)
    }).then(response => response.json())
    .then(data => {
        console.log(data)   
    })
    .catch(error => {
        console.log(error)
    }   )
}

  return (
    <>
    <Link to='/register'>Resgister</Link>
         <div className='container text-center'>
                        <TextField id="email" onChange={(e)=>{setFormData({...formData,email:e.target.value})}} type="email"label="Email" variant="outlined" />
                        </div>
                        <div className='mt-3'>
                        <TextField id="password" onChange={(e)=>{setFormData({...formData,password:e.target.value})}} type="password" label="Password" variant="outlined" />
                    </div>
                        <div className='mt-3'>
                        <Button variant="contained" onClick={handleFormSubmit} >Login</Button>
                    </div>
    </>
  )
}
export default Login;
