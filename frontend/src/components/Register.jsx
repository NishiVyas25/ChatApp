import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, useNavigate} from 'react-router-dom';
import axios from 'axios';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            await axios.post('http://localhost:4000/api/auth/register',{username, password});
            navigate('/login');
        }catch(err){
            alert(err.message);
        }
    };
    return(
        <div style={styles.container}>
            <h2 style={styles.title}>Register</h2>
            <form style={styles.form} onSubmit={handleSubmit}>
                <input
                type='text'
                value={username}
                required
                onChange={(e)=>setUsername(e.target.value)}
                style={styles.input}/>

                <input
                type='password'
                value={password}
                required
                onChange={(e)=>setPassword(e.target.value)}
                style={styles.input}/>

                <button type='submit' style={styles.button}>Register</button>
            </form>
            
        </div>
    );
};

const styles = {
    container: {
        maxWidth:'400px',
        margin:'0 auto',
        padding:'20px',
        border:'1px solid #ccc',
        borderRadius:'5px',
        boxShadow:'0 2px 5px rgba(0,0,0,0.1)',
    },
    title: {
        textAlign:'center',
        marginBottom:'20px',
    },
    form:{
        display:'flex',
        flexDirection:'column',
    },
    input: {
        marginBottom:'10px',
        padding:'8px',
        border:'1px solid #ccc',
        borderRadius:'5px',
        fontSize:'16px',
    },
    button: {
        backgroundColor:'#007bff',
        color:'#fff',
        border:'none',
        borderRadius:'5px',
        padding:'10px',
        Cursor:'pointer',
        fontSize:'16px',
    }
};