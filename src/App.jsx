import News from "./pages/News.jsx";
import EnrollmentPage from "./pages/EnrollmentPage.jsx";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import TrainingProgram from "./pages/TrainingProgram";
import Enroll from "./pages/Enroll";
import About from "./pages/About";
import Infrastructure from "./pages/Infrastructure";
import OrganisationChart from "./pages/OrganisationChart";
import StudentLogin from "./pages/StudentLogin";
import PagePlaceholder from "./components/PagePlaceholder";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="training-program" element={<TrainingProgram />} />
        <Route path="enroll" element={<EnrollmentPage />} />
        <Route path="about" element={<About />} />
        <Route path="infrastructure" element={<Infrastructure />} />
        <Route path="organisation-chart" element={<OrganisationChart />} />
        <Route path="student-login" element={<StudentLogin />} />
        <Route path="news" element={<News />} />
        <Route path="*" element={<PagePlaceholder title="Page not found" note="The page you are looking for does not exist." />} />
      </Route>
    </Routes>
  );
}