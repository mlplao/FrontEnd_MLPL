import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Homepage from "./components/Homepage";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import Dashboard from "./components/Dashboard";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/homepage" element={<Homepage />} />
                <Route path="/students" element={<StudentList />} />
                <Route path="/add-student" element={<AddStudent />} />
            </Routes>
        </Router>
    );
}

export default App;
