import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import Login from "./Login";

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  return token ? <Dashboard /> : <Login />;
}

export default App;