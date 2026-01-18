import {TextField,Button} from '@mui/material';
import { useState } from 'react';
import { Link } from 'react-router-dom';


export function Register() {
    const BASE_URL = "http://127.0.0.1:8000/"
    const [formData,setFormData] = useState({
        "email":"",
        "first_name":"",
        "last_name":"",
        "password":""
    })

    const handleFormSubmit = () => {
        fetch(`${BASE_URL}register/`,{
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

    return(
            <>
            <Link to='/login'>Login</Link>   
            <div className='container text-center'>
                <TextField id="email" onChange={(e)=>{setFormData({...formData,email:e.target.value})}} type="email"label="Email" variant="outlined" />
                </div>
                <div className='mt-3'>
                <TextField id="first_name" onChange={(e)=>{setFormData({...formData,first_name:e.target.value})}} type="text" label="First Name" variant="outlined" />
                </div>
                <div className='mt-3'>
                <TextField id="last_name" onChange={(e)=>{setFormData({...formData,last_name:e.target.value})}} type="text" label="Last Name" variant="outlined" />
                </div>
                <div className='mt-3'>
                <TextField id="password" onChange={(e)=>{setFormData({...formData,password:e.target.value})}} type="password" label="Password" variant="outlined" />
            </div>
                <div className='mt-3'>
                <Button variant="contained" onClick={handleFormSubmit} >Resgister</Button>
            </div>
            
            </>
    )

}
