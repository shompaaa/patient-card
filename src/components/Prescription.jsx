import "./Prescription.css";

export default function Prescription() {
  return (
    <div>
      {/* LEFT PANEL */}

      <div className="leftSide">
        <div className="refBy">Ref By: Dr. Rakib</div>
        <div className="section">
          <div className="heading">C/C</div>
          <div className="row">
            <span className="circle">○</span>

            <span className="ccText">Growth under tongue</span>

            <div className="ccBox">
              <div className="ccBox">
                <div className="dentalChart">
                  <div className="quad">√5</div>
                  <div className="quad">√10</div>
                  <div className="quad">√25</div>
                  <div className="quad">√10</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">Known Case of</div>

          <div className="row">
            <span className="circle">○</span>

            <div className="known">
              HTN ○ DM ○ Asthma ○ COPD ○
              <br />
              IHD ○ CKD ○ CVD ○ Smoking ○
              <br />
              Tobacco Chewing
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">O/E</div>

          <div className="row">
            <span className="circle">○</span>
            <span>Carries</span>
          </div>

          <div className="dentalChart">
            <div className="quad">
              8, 7, 6, 5, 4, 3, 2,
              <br />
              1, E, D, C, B, A
            </div>

            <div className="quad">
              5, 6, 7,
              <br />
              8, D, E
            </div>

            <div className="quad">
              8, 7, 5, 4, C, B,
              <br />A
            </div>

            <div className="quad">
              5, 6, 7,
              <br />
              D, E
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">Investigations</div>

          <div className="row">
            <span className="circle">○</span>
            <span>X-Ray</span>
          </div>

          <div className="dentalChart">
            <div className="quad">
              4, 3, 2, B,
              <br />A
            </div>

            <div className="quad">
              2, 3, 5, 6, 7, B,
              <br />C
            </div>

            <div className="quad">
              7, 5, 3, B,
              <br />A
            </div>

            <div className="quad">
              2, 3, 4, 5, 6, B,
              <br />C
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">D/D</div>

          <div className="row">
            <span className="circle">○</span>
            <span>Hypersensitivity</span>
          </div>

          <div className="dentalChart">
            <div className="quad">
              6, 5, 4,
              <br />
              B, A
            </div>

            <div className="quad">
              6, 7, 8,
              <br />
              D, E
            </div>

            <div className="quad">
              5, 4,
              <br />
              B, A
            </div>

            <div className="quad">
              1, 2, 3,
              <br />
              4, C, D
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">Diagnosis</div>

          <div className="row">
            <span className="circle">○</span>
            <span>Pulpities</span>
          </div>

          <div className="dentalChart">
            <div className="quad">
              5, 4, 3, 2,
              <br />
              B, A
            </div>

            <div className="quad">
              4, 5, 6, 7, 8,
              <br />
              D, E
            </div>

            <div className="quad">
              5, 4, 3, B,
              <br />A
            </div>

            <div className="quad">5, 6, 7, 8, E</div>
          </div>
        </div>

        <div className="section">
          <div className="heading">Reports</div>

          <div className="reports">
            <div className="test-name">
              S.
              <br />
              Creatinine
            </div>

            <div>
              Result
              <br />
              mmol/L
            </div>
            <div>
              <p>10 June, 2026</p>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="heading">D/H</div>

          <div className="row">
            <span className="circle">○</span>
            <span>Indacaterol + Glycopyrronium</span>
          </div>

          <div className="row">
            <span className="circle">○</span>
            <span>Metronidazole</span>
          </div>
        </div>
      </div>
    </div>
  );
}
