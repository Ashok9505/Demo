import './App.css';
import { Navigate, BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import UsersPage from './Components/UsersPage';
import UserRegister from './Components/UserRegister';
import PersonForm from './Components/PersonForm';
import ModuleScreen from './Components/ModuleScreen'; 
import SearchPatients from './Components/SearchPatients';
import PerformForm from './Components/PerformForm';
import ImageUpload from './Components/ImageUpload';
import GetImageById from './Components/GetImageById';
import DoctorForm from './Components/DoctorForm';
import Visit from './Components/Visit';
import DiagnosisForm from './Components/DiagnosisForm';
import PaymentForm from './Components/PaymentForm';
import AssignDoctor from './Components/AssignDoctor';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserRegister />} />
        <Route path="/dashboard" element={<ModuleScreen />} />
        <Route path="/users" element={<PersonForm />} />
         <Route path="/search-patients" element={<SearchPatients />} />
         <Route path="/performform/:id" element={<PerformForm />} />
         <Route path="/image-upload" element={<ImageUpload />} />
        <Route path="/get-image-by-id" element={<GetImageById />} />
        <Route path="/doctor-registration" element={<DoctorForm />} />
        <Route path="/visit-request" element={<Visit />} />
        <Route path="/diagnostic" element={<DiagnosisForm />} />
        <Route path="/assign-doctor" element={<AssignDoctor />} />
        <Route path="/payment" element={<PaymentForm />} />
      </Routes>
    </Router>
  );
};

export default App;
