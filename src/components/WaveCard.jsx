import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import "../styles/WaveCard.css";

const WaveCard = ({ patient, hospital }) => {
  return (
    <div className="wave-container">
      {/* FRONT */}

      <div className="wave-card front-wave">
        <div className="wave-bg"></div>

        <div className="wave-header">
          <div>
            <h2>{hospital.name}</h2>
            <span>{hospital.tagline}</span>
          </div>
        </div>

        <div className="wave-body">
          <div className="wave-photo-card">
            <img
              src={patient.photo}
              alt={patient.name}
              className="wave-photo"
            />
          </div>

          <div className="wave-details">
            <h3>{patient.name}</h3>
            <div className="uhid">{patient.uhid}</div>
            <div className="detail">
              <span>Gender:</span>
              <strong>{patient.gender}</strong>
            </div>

            <div className="detail">
              <span>Contact:</span>
              <strong>{patient.contact}</strong>
            </div>

            <div className="detail">
              <span>Blood Group:</span>
              <strong>{patient.bloodGroup}</strong>
            </div>

            <div className="detail">
              <span>DOB:</span>
              <strong>{patient.dob}</strong>
            </div>
          </div>

          <div className="wave-qr">
            <QRCodeCanvas value={patient.uhid} size={90} />
          </div>
        </div>
      </div>

      {/* BACK */}

      <div className="wave-card back-wave">
        <div className="left-panel">
          <h2>{hospital.name}</h2>
          <p>{hospital.tagline}</p>
        </div>

        <div className="right-panel">
          <h3>Card Usage</h3>
          <ul>
            <li>Bring card during visit</li>
            <li>Patient identification</li>
            <li>Required for registration</li>
          </ul>
          <div className="emergency-box">
            <span>Emergency</span>
            <strong>{hospital.emergencyContact}</strong>
          </div>

          <p>{hospital.website}</p>
        </div>
      </div>
    </div>
  );
};

export default WaveCard;
