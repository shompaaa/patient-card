import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import "../styles/PremiumCard.css";

const PremiumCard = ({ patient, hospital }) => {
  return (
    <div className="premium-wrapper">
      {/* FRONT */}

      <div className="premium-card front-premium">
        <div className="premium-top">
          <div>
            <h2>{hospital.name}</h2>

            <span>Premium Patient Card</span>
          </div>

          <div className="vip-badge">VIP</div>
        </div>

        <div className="gold-line"></div>

        <div className="premium-body">
          <img
            src={patient.photo}
            alt={patient.name}
            className="premium-photo"
          />

          <div className="premium-info">
            <h3>{patient.name}</h3>
            <p>{patient.uhid}</p>

            <div className="premium-info-row">
              <span>Gender:</span>
              <strong>{patient.gender}</strong>
            </div>

            <div className="premium-info-row">
              <span>Blood:</span>
              <strong>{patient.bloodGroup}</strong>
            </div>

            <div className="premium-info-row">
              <span>Contact:</span>
              <strong>{patient.contact}</strong>
            </div>

            <div className="premium-info-row">
              <span>DOB:</span>
              <strong>{patient.dob}</strong>
            </div>
          </div>

          <div className="premium-qr">
            <QRCodeCanvas value={patient.uhid} size={100} />
          </div>
        </div>
      </div>

      {/* BACK */}

      <div className="premium-card back-premium">
        <div className="gold-title">GOLD MEMBER BENEFITS</div>

        <ul className="gold-benefits">
          <li>Faster Registration</li>

          <li>Priority Consultation</li>

          <li>Digital Verification</li>

          <li>Dedicated Support</li>
        </ul>

        <div className="gold-contact">
          <span>Emergency Contact</span>
          <strong>{hospital.emergencyContact}</strong>
        </div>

        <div className="gold-footer">{hospital.website}</div>
      </div>
    </div>
  );
};
export default PremiumCard;
