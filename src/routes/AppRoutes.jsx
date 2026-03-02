import { Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Dashboard from "../pages/Dashboard";

const Students = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-8"
    >
      <h1>Students Page</h1>
    </motion.div>
  );
};

const AppRoutes = ({ location }) => {
  return (
    <Routes location={location}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/students" element={<Students />} />
    </Routes>
  );
};

export default AppRoutes;