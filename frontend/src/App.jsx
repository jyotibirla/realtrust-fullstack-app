
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
       <Route path="/admin/*" element={<AdminLayout />} />

      </Routes>
    </Router>
  );
}

export default App;
