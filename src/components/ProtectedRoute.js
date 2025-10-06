import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ role }) {
    const auth = JSON.parse(localStorage.getItem("auth"));

}    

export default ProtectedRoute;