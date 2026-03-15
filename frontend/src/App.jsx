import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/Singin";
import Signup from "./pages/Singup";
import { useContext } from "react";
import { userDataContext } from "./context/UserContext";
import Dashboard from "./pages/Dashboard";
import DownloadPage from "./components/DownloadPage";
import MeetingHistory from "./pages/MeetingHistory";

function App() {

  const { userData } = useContext(userDataContext);

  return (
    

    <Routes>

      <Route
        path="/"
        element={userData ? <Dashboard /> : <Navigate to="/signin" />}
      />

      <Route
        path="/signup"
        element={!userData ? <Signup /> : <Navigate to="/" />}
      />

      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to="/" />}
      />

      <Route
          path="/download-transcript"
          element={
            <DownloadPage
              title="Transcript"
            />
          }
        />

        <Route
          path="/download-summary"
          element={
            <DownloadPage
              title="Summary"
            />
          }
        />

        <Route path="/history" element={<MeetingHistory/>} />


    </Routes>

  );
}

export default App;