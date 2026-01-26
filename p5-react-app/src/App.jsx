import Router from './routers/Router'
import { AuthProvider } from "./AuthContext/AuthContext"

function App() {

  return (
    <>
    <AuthProvider>
      <Router />
    </AuthProvider>
    </>
  )
}

export default App
