import React from "react";
import CorporateCard from "./components/CorporateCard";
import WaveCard from "./components/WaveCard";
import PremiumCard from "./components/PremiumCard";
import MinimalCard from "./components/MinimalCard";
import patientImage from './assets/patient.jpg'
import hospitalLogo from './assets/hospital.png'
// import Prescription from "./components/Prescription";

function App() {
  const patient = {
    photo: patientImage,
    name: "Rakib Hossain",
    uhid: "UHID-2025-00001",
    gender: "Male",
    contact: "+8801712345678",
    bloodGroup: "O+",
    dob: "15 May 1995",
  };

  const hospital = {
    logo: hospitalLogo,
    name: "City Life Hospital",
    tagline: "Care With Compassion",
    website: "www.citylifehospital.com",
    emergencyContact: "+8801700000000",
    address: "Dhaka, Bangladesh",
  };

  return (
    <div className="app">
      {/* <Prescription></Prescription> */}
      <CorporateCard patient={patient} hospital={hospital} />
      <WaveCard patient={patient} hospital={hospital} />
      <PremiumCard patient={patient} hospital={hospital} />
      <MinimalCard patient={patient} hospital={hospital} />
    </div>
  );
}

export default App;
