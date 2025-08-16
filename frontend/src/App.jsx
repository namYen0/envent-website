import { Routes, Route } from "react-router-dom";
import Login from "@pages/Login";
import Register from "@pages/Register";
import UserLayout from "@layouts/UserLayout";
import AdminLayout from "@layouts/AdminLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/u/home" element={<UserLayout />} />
      <Route path="/a/home" element={<AdminLayout />} />
    </Routes>
  );
}

export default App;
