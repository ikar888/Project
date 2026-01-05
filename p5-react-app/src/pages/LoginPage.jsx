import { useState } from 'react'
import { useNavigate } from "react-router-dom"
import axiosInstance from '../config/backendConfig'
import Button01 from '../components/Button01'
import TextBox from '../components/TextBox'
import { useAuth } from '../AuthContext/AuthContext'

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [signingIn, setSigningIn] = useState(false)
  const { dispatch } = useAuth()
// username: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   password: {
//     type: String,
//     required: true
//   },

  const handleSubmit =  async () => {
    setSigningIn(true)
    try {
      const response = await axiosInstance.post(
        'api/v1/user/login', {
        username: username, 
        password: password
      }
    )
      alert(response.data.message)
      dispatch({ type: "LOGIN" ,payload: response.data.user})
      setUsername('')
      setPassword('')
      navigate("/dashboard")
      
    }catch (error) {
      alert(error.response.data.message)
    } finally {
      setSigningIn(false)
    }
  }

  return (
    <>
    <div>
      <h1 className='text-2xl font-semibold m-2'>Sign In</h1>
      <form></form>

      <div>
        <label className='text-lg m-2'>Username:</label>
        <TextBox
        input={'text'}
        value={username}
        onChange={setUsername}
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
      onClick={handleSubmit}
      buttonName={signingIn ? 'Logging in...' : 'Login' }
      disabled={signingIn}
      />
    </div>
    </>
  )
}

export default LoginPage