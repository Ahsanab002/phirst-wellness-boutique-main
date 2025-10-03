
import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import AdminApp from "./AdminApp";

const AdminRoot = () => (
  <Routes>
    <Route path="signin" element={<SignIn />} />
    <Route path="/*" element={<AdminApp />} />
    <Route path="*" element={<Navigate to="/admin/signin" />} />
  </Routes>
);

export default AdminRoot;
