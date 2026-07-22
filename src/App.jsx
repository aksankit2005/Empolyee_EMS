import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashborad from "./components/Dashboard/EmployeeDashborad";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./pages/Authprovider";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData = useContext(AuthContext);
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const parsedUser = JSON.parse(loggedInUser);
      setUser(parsedUser.role);
      if (parsedUser.role === "employee") {
        const employees = JSON.parse(localStorage.getItem("employees"));
        const latestEmployee = employees?.find(e => e.email === parsedUser.data?.email);
        setLoggedInUserData(latestEmployee || parsedUser.data);
      }
    }
  }, []);

  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => email === e.email && password === e.password
      );
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee })
        );
      } else {
        alert("Invalid credentials");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user ? 
        <Login handleLogin={handleLogin} />:''}
      
       { user == "admin" ? 
        <AdminDashboard  changeUser={setUser}/>
       : 
      (user == 'employee'?<EmployeeDashborad changeUser={setUser} data={loggedInUserData} />:null)
       }
    </>
  );
};

export default App;
