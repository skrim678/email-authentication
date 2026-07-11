import React, { useRef, useState } from 'react';
import { auth } from '../Firebase/Firebase.init';
import { sendPasswordResetEmail } from 'firebase/auth';
import { signInWithEmailAndPassword } from 'firebase/auth/cordova';

const Login = () => {
    const [error,setError]=useState('');
    const emailRef = useRef();
    const handleLogin = e =>{
        e.preventDefault();
        const email =e.target.email.value;
        const password=e.target.password.value;
        console.log(email,password)
        
        //"নতুন Login শুরু করার আগে আগের সব error message মুছে ফেলো।"
        setError('');

        signInWithEmailAndPassword(auth,email,password)
         .then(result => {
            console.log(result.user);
            //User Email Verify করেছে কিনা চেক করে।
            if(!result.user.emailVerified){
                alert('Please verify your email address')
            }
         })
          .catch(error =>{
            console.log(error.message);
            
            setError(error.message)
          })
    }

    const handleForgetPassword = () =>{
        const email = emailRef.current.value;

        if(!email){
            alert("Please enter your email first");
            return;
        }
        console.log('forget password',email)

        //User-এর Email-এ Password Reset Link পাঠায়।
        sendPasswordResetEmail(auth,email)
        .then(() =>{
            alert('Please check your email')
         })
        .catch(error =>{
            setError(error.message);
        })
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Login now!</h1>
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
    <form onSubmit={handleLogin}>
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" 
          name='email'
          ref={emailRef}/>
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password"
          name='password' />
          <div onClick={handleForgetPassword}>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
    </form>
       {
          error && <p className='text-red-600'>{error}</p>
        }
      </div>
    </div>
  </div>
</div>
    );
};

export default Login;