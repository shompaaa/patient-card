import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import "../styles/CorporateCard.css";

const CorporateCard = ({ patient, hospital }) => {
  return (
    <div className="card-container">
      {/* FRONT */}

      <div className="patient-card front">
        <div className="top-header">
          <div className="hospital-section">
            <img
              className="hospital-logo"
              src={hospital.logo}
              alt="hospital_logo"
            />

            <div>
              <h2>{hospital.name}</h2>
              <span>{hospital.tagline}</span>
            </div>
          </div>
          <div className="card-badge">PATIENT ID CARD</div>
        </div>

        <div className="middle-section">
          <div className="photo-wrapper">
            <img
              src={patient.photo}
              alt={patient.name}
              className="patient-photo"
            />
          </div>

          <div className="patient-info">
            <h3>{patient.name}</h3>

            <p>
              <strong>UHID: </strong>
              {patient.uhid}
            </p>

            <p>
              <strong>Gender: </strong>
              {patient.gender}
            </p>

            <p>
              <strong>Contact: </strong>
              {patient.contact}
            </p>

            <p>
              <strong>Blood: </strong>
              {patient.bloodGroup}
            </p>

            <p>
              <strong>DOB: </strong>
              {patient.dob}
            </p>
          </div>

          <div className="qr-section">
            <QRCodeCanvas value={patient.uhid} size={100} />
          </div>
        </div>

        <div className="bottom-strip">Your Health, Our Priority</div>
      </div>

      {/* BACK */}

      <div className="patient-card back">
        <div className="back-header">
          <h3>{hospital.name}</h3>
          <span>{hospital.website}</span>
        </div>

        <div className="terms">
          <h4>Terms & Conditions</h4>
          <ul>
            <li>Valid for registered patient only.</li>
            <li>Bring this card every visit.</li>
            <li>Non-transferable.</li>
          </ul>
        </div>

        <div className="emergency">
          <strong>Emergency Contact</strong>

          <p>{hospital.emergencyContact}</p>
        </div>

        <div className="address">{hospital.address}</div>
      </div>
    </div>
  );
};

export default CorporateCard;
