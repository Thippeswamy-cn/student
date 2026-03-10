
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Login */
import Login from "./pages/login/Login";

/* Principal */
import PrincipalDashboard from "./pages/principal/PrincipalDashboard";
import StudentTable from "./pages/principal/StudentTable";
import Teachers from "./pages/principal/Teachers";
import Announcements from "./pages/principal/Announcements";
import Reports from "./pages/principal/Reports";


/* Student */
import StudentDashboard from "./pages/student/StudentDashboard";
import Profile from "./pages/student/Profile";
import ExamSchedule from "./pages/student/ExamSchedule";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Principal Routes */}

        <Route path="/principal" element={<PrincipalDashboard />} />

        <Route path="/principal/students" element={<StudentTable />} />

        <Route path="/principal/teachers" element={<Teachers />} />

        <Route path="/principal/announcements" element={<Announcements />} />

        <Route path="/principal/reports" element={<Reports />} />

   

        {/* Student Routes */}

        <Route path="/student/dashboard" element={<StudentDashboard />} />

        <Route path="/student/profile" element={<Profile />} />

        <Route path="/student/exams" element={<ExamSchedule />} />

        

      </Routes>

    </BrowserRouter>
  );
}

export default App;

