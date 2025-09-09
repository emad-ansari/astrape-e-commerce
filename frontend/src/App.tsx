import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import SignUpPage from './pages/SignUpPage';
import SignInPage from "./pages/signin";

function App() {
	return (
    <Router >
      <Routes>
        <Route path = '/' element = {<HomePage />}/>
        <Route path = '/signup' element  = {<SignUpPage/>} />
        <Route path = '/login' element  = {<SignInPage/>} />
      </Routes>

    </Router>
  )
  
}

export default App;
