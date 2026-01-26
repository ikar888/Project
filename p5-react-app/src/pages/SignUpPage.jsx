import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import axiosInstance from '../config/backendConfig'
import Button01 from '../components/Button01'
import TextBox from '../components/TextBox'


const SignUpPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signingUp, setSigningUp] = useState(false)
// username: {
//     type: String,
//     required: true,
//     unique: true
//   },
  
//   email: {
//     type: String,
//     required: true,
//     unique: true
//   },

//   password: {
//     type: String,
//     required: true
//   },

//   createdAt: {
//     type: Date,
//     default: Date.now
//   }

  const handleSubmit = async() => {
    setSigningUp(true)
    try {
      const response = await axiosInstance.post(
        'api/v1/user/signup', {
        username: username,
        password: password,
        email: email
      })
      alert(response.data.message)
    } catch (error) {
      alert(error.response.data.message)
    } finally {
      setSigningUp(false)
      navigate('/login')
    }
  }

  return (
    <>
    <div>
      <h1 className='text-2xl font-semibold m-2'>Sign Up</h1>
      <form></form>

      <div>
        <label className='text-lg m-2'>Username:</label>
        <TextBox
        type='text'
        value={username}
        onChange={setUsername}
        required
        />
      </div>
      
      <div>
        <label className='text-lg m-2'>Email:</label>
        <TextBox
        type='email'
        value={email}
        onChange={setEmail}
        required
        />
      </div>

      <div>
        <label className='text-lg m-2'>Password:</label>
        <TextBox 
        type='password'
        value={password}
        onChange={setPassword}
        required
        />
      </div>
      <Button01 
      buttonName= { signingUp ? 'Signing up...' : 'Sign Up' }
      disabled={signingUp}
      onClick={handleSubmit}
      />
    </div>
    </>
  )
}

export default SignUpPage