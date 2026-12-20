import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App.jsx";
import Layout from "./components/Layout";
import LoginForm from "./features/auth/components/LoginForm";
import RegisterForm from "./features/auth/components/RegisterForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />
      },
      {
        path: "login",
        element: <LoginForm />
      },
      {
        path: "register",
        element: <RegisterForm />
      },
      {
        path: "dashboard",
        element: <App />
      }
    ]
  }
]);
