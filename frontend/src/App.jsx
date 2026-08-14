import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  updateComplaint,
  resetComplaint,
} from "./store/complaintSlice";

function App() {
  const dispatch = useDispatch();

  const complaint = useSelector((state) => state.complaint);

  const handleChange = (field, value) => {
    dispatch(
      updateComplaint({
        field,
        value,
      })
    );
  };

  return (
    <div className="app">
      <div className="main-container">

        {/* LEFT SIDE */}
        <div className="complaint-card">

          <div className="header">
            <div>
              <h1>Log Customer Complaint</h1>
              <p>API & FDF Quality Assurance Module</p>
            </div>

            <span className="status">Pending Triage</span>
          </div>

          {/* 1. ORIGIN */}
          <section>
            <h3>1. ORIGIN & CUSTOMER DETAILS</h3>

            <div className="form-grid">

              <div className="field">
                <label>Complaint Source</label>

                <input
                  value={complaint.complaintSource}
                  onChange={(e) =>
                    handleChange("complaintSource", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

              <div className="field">
                <label>Customer Name</label>

                <input
                  value={complaint.customerName}
                  onChange={(e) =>
                    handleChange("customerName", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

            </div>
          </section>

          {/* 2. PRODUCT */}
          <section>
            <h3>2. PRODUCT & BATCH IDENTIFICATION</h3>

            <div className="form-grid">

              <div className="field">
                <label>Product Name</label>

                <input
                  value={complaint.productName}
                  onChange={(e) =>
                    handleChange("productName", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

              <div className="field">
                <label>Product Strength/Grade</label>

                <input
                  value={complaint.productStrength}
                  onChange={(e) =>
                    handleChange("productStrength", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

              <div className="field">
                <label>Batch/Lot Number</label>

                <input
                  value={complaint.batchNumber}
                  onChange={(e) =>
                    handleChange("batchNumber", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

              <div className="field">
                <label>Manufacturing Date</label>

                <input
                  type="date"
                  value={complaint.manufacturingDate}
                  onChange={(e) =>
                    handleChange("manufacturingDate", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Expiry Date</label>

                <input
                  type="date"
                  value={complaint.expiryDate}
                  onChange={(e) =>
                    handleChange("expiryDate", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Quantity Affected</label>

                <div className="quantity">

                  <input
                    value={complaint.quantityAffected}
                    onChange={(e) =>
                      handleChange("quantityAffected", e.target.value)
                    }
                    placeholder="Awaiting AI extraction..."
                  />

                  <span>kg</span>

                </div>
              </div>

            </div>
          </section>

          {/* 3. COMPLAINT */}
          <section>
            <h3>3. COMPLAINT DETAILS</h3>

            <div className="form-grid">

              <div className="field">
                <label>Complaint Type</label>

                <input
                  value={complaint.complaintType}
                  onChange={(e) =>
                    handleChange("complaintType", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

              <div className="field">
                <label>Complaint Date</label>

                <input
                  type="date"
                  value={complaint.complaintDate}
                  onChange={(e) =>
                    handleChange("complaintDate", e.target.value)
                  }
                />
              </div>

              <div className="field full">
                <label>Detailed Complaint Description</label>

                <textarea
                  value={complaint.description}
                  onChange={(e) =>
                    handleChange("description", e.target.value)
                  }
                  placeholder="Awaiting AI extraction..."
                />
              </div>

            </div>
          </section>

          {/* 4. ASSESSMENT */}
          <section>
            <h3>4. INITIAL ASSESSMENT & PRIORITY</h3>

            <div className="form-grid">

              <div className="field">
                <label>Initial Severity</label>

                <select
                  value={complaint.severity}
                  onChange={(e) =>
                    handleChange("severity", e.target.value)
                  }
                >
                  <option value="">
                    Awaiting AI extraction...
                  </option>

                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="field">
                <label>Priority</label>

                <select
                  value={complaint.priority}
                  onChange={(e) =>
                    handleChange("priority", e.target.value)
                  }
                >
                  <option value="">
                    Awaiting AI extraction...
                  </option>

                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

            </div>
          </section>

          {/* BUTTONS */}
          <div className="form-actions">

            <button
              className="reset-btn"
              onClick={() => dispatch(resetComplaint())}
            >
              ↻ Reset Form
            </button>

            <button className="save-btn">
              ▣ Save Complaint
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="assistant-card">

          <div className="assistant-header">

            <h2>✦ AI Complaint Intake Assistant</h2>

            <span className="beta">BETA</span>

          </div>

          <div className="upload-box">

            <div className="upload-icon">☁</div>

            <p>
              Drag & drop complaint document here
            </p>

            <span>
              or <b>click to browse</b>
            </span>

          </div>

          <div className="or">
            <span></span>
            OR
            <span></span>
          </div>

          <button className="paste-btn">
            ▤ &nbsp; Paste Complaint Text / Email
          </button>

          <div className="supported">
            <b>ⓘ Supported formats:</b> PDF, DOCX, TXT, EML
            <br />
            <b>Max file size:</b> 10MB
          </div>

          <div className="extraction">

            <h4>EXTRACTION PROGRESS</h4>

            <div className="progress-row">

              <div className="progress">
                <div className="progress-fill"></div>
              </div>

              <span>10%</span>

            </div>

            <p>
              Analyzing document content and extracting key details...
            </p>

            <small>
              Please wait, this may take a few moments.
            </small>

          </div>

          <div className="ai-section">

            <h4>AI ASSISTANT</h4>

            <div className="ai-message">

              <div className="bot-icon">🤖</div>

              <p>
                Upload a complaint document or paste text above.
                <br />
                I will automatically extract the details and populate
                the form for you.
              </p>

            </div>

          </div>

          <div className="chat-area">

            <input
              placeholder="Ask me anything about this complaint..."
            />

            <button>➤</button>

          </div>

          <p className="disclaimer">
            AI responses may contain errors. Please verify information.
          </p>

        </div>

      </div>
    </div>
  );
}

export default App;