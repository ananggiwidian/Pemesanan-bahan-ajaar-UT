import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginForm from "./assets/components/Login";
import Dashboard from "./assets/components/dashboard";
import Informasi from "./assets/components/Informasi";
import Tracking from "./assets/components/Tracking";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/informasi" element={<Informasi />} />
        <Route path="/tracking" element={<Tracking />} />
      </Routes>
    </Router>
  );
}
export default App;
