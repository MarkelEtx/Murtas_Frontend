import { Routes, Route, Navigate } from "react-router";
import Login from "./pages/Login/Login";

function App() {

  return (
   <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route path="*" element={<Navigate to="/login" replace />} />
   </Routes>
  )
}

export default App
