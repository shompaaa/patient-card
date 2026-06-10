import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import "../styles/MinimalCard.css";

const MinimalCard = ({ patient, hospital }) => {
  return (
    <div className="card-wrapper">

      {/* FRONT SIDE */}

      <div className="corporate-card">

        <div className="card-header">
          <div className="hospital-section">
            <img
              src={hospital.logo}
              alt="Hospital Logo"
              className="hospital-logo"
            />

            <div>
              <h2>{hospital.name}</h2>
              <span>{hospital.tagline}</span>
            </div>
          </div>

          <div className="card-badge">
            PATIENT ID CARD
          </div>
        </div>

        <div className="card-content">

          <div className="photo-section">
            <img
              src={patient.photo}
              alt={patient.name}
              className="patient-photo"
            />
          </div>

          <div className="details-section">

            <div className="minimal-info-row">
              <label>Patient ID:</label>
              <span>{patient.uhid}</span>
            </div>

            <div className="minimal-info-row">
              <label>Name:</label>
              <span>{patient.name}</span>
            </div>

            <div className="minimal-info-row">
              <label>DOB:</label>
              <span>{patient.dob}</span>
            </div>

            <div className="minimal-info-row">
              <label>Gender:</label>
              <span>{patient.gender}</span>
            </div>

            <div className="minimal-info-row">
              <label>Blood Group:</label>
              <span>{patient.bloodGroup}</span>
            </div>

            <div className="minimal-info-row">
              <label>Contact:</label>
              <span>{patient.contact}</span>
            </div>

          </div>

          <div className="qr-section">
            <QRCodeCanvas
              value={patient.uhid}
              size={100}
            />
          </div>

        </div>

        <div className="card-footer">
          Compassion | Care | Excellence
        </div>

      </div>

      {/* BACK SIDE */}

      <div className="corporate-card">

        <div className="back-body">

          <div className="terms-section">
            <h3>Terms & Conditions</h3>

            <ul>
              <li>This card is non-transferable.</li>
              <li>Carry this card during every visit.</li>
              <li>Property of the hospital.</li>
              <li>Return if found.</li>
            </ul>
          </div>

          <div className="hospital-contact">

            <img
              src={hospital.logo}
              alt="Hospital Logo"
              className="back-logo"
            />

            <h2>{hospital.name}</h2>
            <p>{hospital.phone}</p>
            <p>{hospital.website}</p>
            <p>{hospital.address}</p>

          </div>

        </div>

        <div className="card-footer">
          Emergency Helpline : {hospital.emergencyContact}
        </div>

      </div>

    </div>
  );
};

export default MinimalCard;