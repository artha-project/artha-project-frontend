import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChatSystem from "./Components/ChatSystem";
import Form1 from "./Components/Form1";
import Form2 from "./Components/Form2";
import Form3 from "./Components/Form3";
import Form4 from "./Components/Form4";
import Instructions from "./Components/Instructions";
import CallSuccessForm from "./Components/CallSuccessForm";
import Navbar from "./Components/Navbar";
import ExamInstruction from "./Components/ExamInstruction";
import ExamResult from "./Components/ExamReport";
import Exam from "./Components/Exam";
import LoadingScreen from "./Components/LoadingScreen";
import Register from "./Components/Register";
import Login from "./Components/Login";
import VerifyOtp from "./Components/verifyOtp";
import ForgotPassword from "./Components/ForgotPassword";
import Payment from "./Components/Payment";
import PaymentSuccess from "./Components/PaymentSuccess";
import TestCompleted from "./Components/TestCompleted";
import ExamDetailedReport from "./Components/ExamDetailedReport";
import ScrollToTop from "./components/ScrollToTop";
import About from "./Components/pages/About";
import ExamsCoverage from "./Components/ExamsCoverage";
import ExamDetails from "./Components/ExamDetails";
import Contact from "./Components/Contact";
import LandingPage from "./Components/LandingPage";
import UserDashboard from "./Components/User_Dashbaord/DashboardOverview";
import AccountSettings from "./Components/User_Dashbaord/AccountSettings";
import CareerReport from "./Components/User_Dashbaord/CareerReport";
import CounsellingSessions from "./Components/User_Dashbaord/CounsellingSessions";
import ProgressTracking from "./Components/User_Dashbaord/ProgressTracking";
import Roadmap from "./Components/User_Dashbaord/Roadmap";
import ExamDetailView from "./Components/User_Dashbaord/ExamDetailView";
import Header from "./Components/User_Dashbaord/Header";
import Sidebar from "./Components/User_Dashbaord/Sidebar";
import ResourcesLibrary from "./Components/User_Dashbaord/ResourcesLibrary";
import Layout from "./Components/Layout";
import PrivacyTerms from "./Components/pages/PrivacyTerms";
import FullReport from "./Components/FullReport";
import ProtectedRoute from "./Components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chatsystem" element={<ProtectedRoute><ChatSystem /></ProtectedRoute>} />
        <Route path="/form1" element={<ProtectedRoute><Form1 /></ProtectedRoute>} />
        <Route path="/form2" element={<ProtectedRoute><Form2 /></ProtectedRoute>} />
        <Route path="/form3" element={<ProtectedRoute><Form3 /></ProtectedRoute>} />
        <Route path="/form4" element={<ProtectedRoute><Form4 /></ProtectedRoute>} />
        <Route path="/instructions" element={<ProtectedRoute><Instructions /></ProtectedRoute>} />
        <Route path="/callsuccessform" element={<ProtectedRoute><CallSuccessForm /></ProtectedRoute>} />
        <Route path="/examinstruction" element={<ProtectedRoute><ExamInstruction /></ProtectedRoute>} />
        <Route path="/examreport" element={<ProtectedRoute><ExamResult /></ProtectedRoute>} />
        <Route path="/exam" element={<ProtectedRoute><Exam /></ProtectedRoute>} />
        <Route path="/loading" element={<LoadingScreen />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
        <Route path="/payment-success" element={<ProtectedRoute><PaymentSuccess /></ProtectedRoute>} />
        <Route path="/test-completed" element={<ProtectedRoute><TestCompleted /></ProtectedRoute>} />
        <Route path="/exam-detailed-report" element={<ProtectedRoute><ExamDetailedReport /></ProtectedRoute>} />
        <Route path="/about" element={<About />} />
        <Route path="/exams-coverage" element={<ExamsCoverage />} />
        <Route path="/exams/:examName" element={<ExamDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms-and-conditions" element={<PrivacyTerms />} />
        <Route path="/full-report" element={<ProtectedRoute><FullReport /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="career-report" element={<ProtectedRoute><CareerReport /></ProtectedRoute>} />
          <Route path="roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
          <Route path="progress-tracking" element={<ProtectedRoute><ProgressTracking /></ProtectedRoute>} />
          <Route path="counselling-sessions" element={<ProtectedRoute><CounsellingSessions /></ProtectedRoute>} />
          <Route path="resources-library" element={<ProtectedRoute><ResourcesLibrary /></ProtectedRoute>} />
          <Route path="exam-detail" element={<ProtectedRoute><ExamDetailView /></ProtectedRoute>} />
          <Route path="settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />

        </Route>
      </Routes>
    </Router>
  );
}   
