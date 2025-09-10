import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Insert from "./pages/insert";
import Update from "./pages/Update";
import Display from "./pages/display";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/insert" element={<Insert />} />
            <Route path="/update" element={<Update />} />
            <Route path="/display" element={<Display />} />
            <Route path="*" element={<Insert />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
