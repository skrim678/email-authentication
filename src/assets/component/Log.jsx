import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth/cordova';
import React, { useRef, useState } from 'react';
import { auth } from '../Firebase/Firebase.init';

const Log = () => {
    const [error,setError]=useState('');
    const emailRef = useRef();
    const handleLog = e =>{
        e.preventDefault();
        const email =e.target.email.value;
        const password=e.target.password.value;
        console.log(email,password);

        setError('');

        signInWithEmailAndPassword(auth,email,password)
        .then(result =>{
            console.log(result.user);
            if(!result.user.emailVerified){
                alert('Please verify yours email address')
            }
        })
        .catch(error =>{
            console.log(error.message);
            setError(error.message)
        })
    }

    const handleForgetPassword = () =>{
        const email =emailRef.current.value;
        if(!email){
            alert('Please enter your email');
            return;
        }
        sendPasswordResetEmail(auth,email)
        .then (() =>{
            alert('Please check your email')
        })
        .catch(error =>{
            setError(error.message)
        })
    }
    return (
        <div>
            
        </div>
    );
};

export default Log;