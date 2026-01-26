import { createContext, useContext, useReducer, useEffect } from "react"
import axiosInstance from '../config/backendConfig'

const AuthContext = createContext()

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {...state, user: action.payload}
    case 'LOGOUT':
      return {...state, user: null}
    case 'SET_USER':
      return {...state, user: action.payload}
    default:
      return state
  }
}

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {user: null})
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axiosInstance.get('api/v1/user/profile')
        dispatch({ type: 'SET_USER', payload: response.data.data.user }
        )
      } catch {
        dispatch({ type: 'LOGOUT'})
      }
    }
    checkAuth();
  }, [])

  return (
    <AuthContext.Provider value={{ user: state.user, dispatch }}>
      {children}
    </AuthContext.Provider>
  )
}

const useAuth = () => useContext(AuthContext)

export {
  AuthProvider,
  useAuth
}

