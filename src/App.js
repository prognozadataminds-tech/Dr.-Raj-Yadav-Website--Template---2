import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Loader from "./ui/Loader";
import Home from "./pages/Home";
import AllPublications from "./pages/AllPublications";
import Conference from "./pages/Conference";
import AllHonors from "./pages/AllHonors";
import Training from "./pages/Training";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={loading ? <Loader /> : <Home />} />
        <Route path="/training" element={loading ? <Loader /> : <Training />} />
        <Route path="/publications" element={<AllPublications />} />
        <Route path="/conference" element={<Conference />} />
        <Route path="/honors" element={<AllHonors />} />
      </Routes>
    </>
  );
}

export default App;
