import { BrowserRouter, Routes, Route } from "react-router-dom";

import Profile from "./components/Profile";
import Student from "./components/Student";
import Admin from "./components/Admin";
import User from "./components/User";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/student" element={<Student />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
