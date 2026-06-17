import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import TextSuite from "./pages/TextSuite";
import ImageSuite from "./pages/ImageSuite";
import AudioSuite from "./pages/AudioSuite";
import HistoryPage from "./pages/HistoryPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Helper to check if a user is "logged in"
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes wrapped in MainLayout */}
        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="text-suite" element={<TextSuite />} />
          <Route path="image-suite" element={<ImageSuite />} />
          <Route path="audio-suite" element={<AudioSuite />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>

        {/* Catch-all: Redirect to dashboard if path doesn't exist */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;