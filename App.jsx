import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthContext, AuthProvider } from "./AuthContext";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ReferralList from "./pages/ReferralPie";
import Earnings from "./pages/EarningsGraph";
import Media from "./pages/Media";
import Profile from "./pages/Profile";
import Onboarding from "./pages/Onboarding";

function AppRoutes() {
  const { auth } = useContext(AuthContext);
console.log("APP ROUTES AUTH =", auth);
 
  if (auth === null) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#2d88d8",
          color: "#fff",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Loading...
      </div>
    );
  }

  const isLoggedIn = Boolean(auth);

  return (
    <Routes>
      <Route
        path="/login"
        element={!isLoggedIn ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/"
        element={!isLoggedIn ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/onboarding"
        element={isLoggedIn ? <Onboarding /> : <Navigate to="/login" />}
      />
      <Route
        path="/dashboard"
        element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
      />
      <Route
        path="/referrals"
        element={isLoggedIn ? <ReferralList /> : <Navigate to="/login" />}
      />
      <Route
        path="/earnings"
        element={isLoggedIn ? <Earnings /> : <Navigate to="/login" />}
      />
      <Route
        path="/media"
        element={isLoggedIn ? <Media /> : <Navigate to="/login" />}
      />
      <Route
        path="/profile"
        element={isLoggedIn ? <Profile /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;