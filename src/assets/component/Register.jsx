import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import React, { useState } from 'react';
import {auth} from '../Firebase/Firebase.init'
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';

const Register = () => {
    
    const [success, setSuccess] = useState(false);
    const [error,setError] = useState('');
    const [showPassword,setShowPassword]=useState(false);

    const handleRegister =(event) =>{
        event.preventDefault();
        const email= event.target.email.value;
        const password=event.target.password.value;
        const terms = event.target.terms.checked;
        console.log('register click',email,password,terms);

        const length6Pattern =/^.{6,}$/;
        if(!length6Pattern.test(password)){
          console.log('password didnt match')
          setError('password must be character or longer');
          return
        }

        //reset status: success or error
        setError('');
        setSuccess(false);

        if(!terms){
          setError('please accept our terms and condition');
          return
        }

         
        createUserWithEmailAndPassword(auth, email, password)
        .then(result => {
            console.log('after creation of a user', result.user);

    setSuccess(true);
    event.target.reset();

    // Email verification
    sendEmailVerification(result.user)
      .then(() => {
        alert('Please login to your email and verify your email address');
      });
  })


  
  .catch((error) => {
    console.log('error happened', error.message);
    setError(error.message);
  });

    const handleTogglePasswordShow=(event) =>{
      event.preventDefault();
      setShowPassword(!showPassword)
    }

  
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Register now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name="email"/>
          <label className="label">Password</label>
          <input 
          type={showPassword ? 'text' :  'password'} 
          className="input"
          placeholder="Password"
           name="password" />
          <button onClick={handleTogglePasswordShow} className='btn btn-xs top-2 right-5 absolute'>
          {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
          </button>
          <div className="">
             <label className="label">
            <input
             type="checkbox"
             className="checkbox"
             name='terms'
                />
            accept out Terms and Condition
         </label>
          </div>
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        {
          success && <p className='text-green-b500'>Account create successfully.</p>
        }
        {
          error && <p className='text-red-600'>{error}</p>
        }
        </form>
        <p>Already have an account ? please<Link to='/login' className='text-blue-500 underline'>Login</Link></p>
     </div>
    </div>
  </div>
</div>
    );
};
}

export default Register;