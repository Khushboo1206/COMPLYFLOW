import "./App.css";
import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateComplaint,
  resetComplaint,
} from "./store/complaintSlice";

function App() {
  const dispatch = useDispatch();
  const complaint = useSelector((state) => state.complaint);

  const [showPasteBox, setShowPasteBox] = useState(false);
  const [complaintText, setComplaintText] = useState("");
  const [extracting, setExtracting] = useState(false);

  // Update Redux field
  const handleChange = (field, value) => {
    dispatch(
      updateComplaint({
        field,
        value,
      })
    );
  };

  // Put AI data into Redux
  const fillForm = (data) => {
    const fields = {
      complaintSource: data.complaint_source,
      customerName: data.customer_name,
      productName: data.product_name,
      productStrength: data.product_strength,
      batchNumber: data.batch_number,
      manufacturingDate: data.manufacturing_date,
      expiryDate: data.expiry_date,
      quantityAffected: data.quantity_affected,
      complaintType: data.complaint_type,
      complaintDate: data.complaint_date,
      description: data.description,
      severity: data.severity,
      priority: data.priority,
    };

    Object.entries(fields).forEach(([field, value]) => {
      if (value !== null && value !== undefined) {
        handleChange(field, String(value));
      }
    });
  };

  // Paste complaint extraction
  const extractComplaint = async () => {
    if (!complaintText.trim()) {
      alert("Please enter complaint text.");
      return;
    }

    try {
      setExtracting(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/complaints/extract",
        {
          text: complaintText,
        }
      );

      fillForm(response.data);

      setShowPasteBox(false);
      setComplaintText("");

      alert("AI extraction completed!");
    } catch (error) {
      console.error("AI extraction failed:", error);
      alert("AI extraction failed. Check the backend.");
    } finally {
      setExtracting(false);
    }
  };

  // File upload extraction
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF or TXT file.");
      event.target.value = "";
      return;
    }

    try {
      setExtracting(true);

      const formData = new FormData();

      formData.append("file", file);

      const response = await axios.post(
        "http://127.0.0.1:8000/complaints/upload",
        formData
      );

      fillForm(response.data.data);

      alert("Document analyzed successfully!");
    } catch (error) {
      console.error(
        "Document extraction failed:",
        error
      );

      alert("Failed to analyze document.");
    } finally {
      setExtracting(false);
      event.target.value = "";
    }
  };

  // Save complaint
  const saveComplaint = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/complaints",
        {
          complaint_source:
            complaint.complaintSource,

          customer_name:
            complaint.customerName,

          product_name:
            complaint.productName,

          product_strength:
            complaint.productStrength,

          batch_number:
            complaint.batchNumber,

          manufacturing_date:
            complaint.manufacturingDate || null,

          expiry_date:
            complaint.expiryDate || null,

          quantity_affected:
            complaint.quantityAffected
              ? Number(complaint.quantityAffected)
              : null,

          complaint_type:
            complaint.complaintType,

          complaint_date:
            complaint.complaintDate || null,

          description:
            complaint.description,

          severity:
            complaint.severity,

          priority:
            complaint.priority,
        }
      );

      console.log(
        "Complaint saved:",
        response.data
      );

      alert(
        "Complaint saved successfully!"
      );

      dispatch(resetComplaint());
    } catch (error) {
      console.error(
        "Save failed:",
        error
      );

      alert(
        "Failed to save complaint."
      );
    }
  };

  return (
    <div className="app">

      <div className="main-container">

        {/* ================= LEFT SIDE ================= */}

        <div className="complaint-card">

          <div className="header">

            <div>
              <h1>
                Log Customer Complaint
              </h1>

              <p>
                API & FDF Quality Assurance Module
              </p>
            </div>

            <span className="status">
              Pending Triage
            </span>

          </div>

          {/* 1. ORIGIN */}

          <section>

            <h3>
              1. ORIGIN & CUSTOMER DETAILS
            </h3>

            <div className="form-grid">

              <div className="field">

                <label>
                  Complaint Source
                </label>

                <input
                  value={
                    complaint.complaintSource
                  }
                  onChange={(e) =>
                    handleChange(
                      "complaintSource",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

              <div className="field">

                <label>
                  Customer Name
                </label>

                <input
                  value={
                    complaint.customerName
                  }
                  onChange={(e) =>
                    handleChange(
                      "customerName",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

            </div>

          </section>

          {/* 2. PRODUCT */}

          <section>

            <h3>
              2. PRODUCT & BATCH IDENTIFICATION
            </h3>

            <div className="form-grid">

              <div className="field">

                <label>
                  Product Name
                </label>

                <input
                  value={
                    complaint.productName
                  }
                  onChange={(e) =>
                    handleChange(
                      "productName",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

              <div className="field">

                <label>
                  Product Strength/Grade
                </label>

                <input
                  value={
                    complaint.productStrength
                  }
                  onChange={(e) =>
                    handleChange(
                      "productStrength",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

              <div className="field">

                <label>
                  Batch/Lot Number
                </label>

                <input
                  value={
                    complaint.batchNumber
                  }
                  onChange={(e) =>
                    handleChange(
                      "batchNumber",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

              <div className="field">

                <label>
                  Manufacturing Date
                </label>

                <input
                  type="date"
                  value={
                    complaint.manufacturingDate
                  }
                  onChange={(e) =>
                    handleChange(
                      "manufacturingDate",
                      e.target.value
                    )
                  }
                />

              </div>

              <div className="field">

                <label>
                  Expiry Date
                </label>

                <input
                  type="date"
                  value={
                    complaint.expiryDate
                  }
                  onChange={(e) =>
                    handleChange(
                      "expiryDate",
                      e.target.value
                    )
                  }
                />

              </div>

              <div className="field">

                <label>
                  Quantity Affected
                </label>

                <div className="quantity">

                  <input
                    value={
                      complaint.quantityAffected
                    }
                    onChange={(e) =>
                      handleChange(
                        "quantityAffected",
                        e.target.value
                      )
                    }
                    placeholder="Awaiting AI extraction..."
                  />

                  <span>
                    kg
                  </span>

                </div>

              </div>

            </div>

          </section>

          {/* 3. COMPLAINT */}

          <section>

            <h3>
              3. COMPLAINT DETAILS
            </h3>

            <div className="form-grid">

              <div className="field">

                <label>
                  Complaint Type
                </label>

                <input
                  value={
                    complaint.complaintType
                  }
                  onChange={(e) =>
                    handleChange(
                      "complaintType",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

              <div className="field">

                <label>
                  Complaint Date
                </label>

                <input
                  type="date"
                  value={
                    complaint.complaintDate
                  }
                  onChange={(e) =>
                    handleChange(
                      "complaintDate",
                      e.target.value
                    )
                  }
                />

              </div>

              <div className="field full">

                <label>
                  Detailed Complaint Description
                </label>

                <textarea
                  value={
                    complaint.description
                  }
                  onChange={(e) =>
                    handleChange(
                      "description",
                      e.target.value
                    )
                  }
                  placeholder="Awaiting AI extraction..."
                />

              </div>

            </div>

          </section>

          {/* 4. ASSESSMENT */}

          <section>

            <h3>
              4. INITIAL ASSESSMENT & PRIORITY
            </h3>

            <div className="form-grid">

              <div className="field">

                <label>
                  Initial Severity
                </label>

                <select
                  value={
                    complaint.severity
                  }
                  onChange={(e) =>
                    handleChange(
                      "severity",
                      e.target.value
                    )
                  }
                >

                  <option value="">
                    Awaiting AI extraction...
                  </option>

                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                  <option value="Critical">
                    Critical
                  </option>

                </select>

              </div>

              <div className="field">

                <label>
                  Priority
                </label>

                <select
                  value={
                    complaint.priority
                  }
                  onChange={(e) =>
                    handleChange(
                      "priority",
                      e.target.value
                    )
                  }
                >

                  <option value="">
                    Awaiting AI extraction...
                  </option>

                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                  <option value="Urgent">
                    Urgent
                  </option>

                </select>

              </div>

            </div>

          </section>

          {/* BUTTONS */}

          <div className="form-actions">

            <button
              className="reset-btn"
              onClick={() =>
                dispatch(
                  resetComplaint()
                )
              }
            >
              ↻ Reset Form
            </button>

            <button
              className="save-btn"
              onClick={saveComplaint}
            >
              ▣ Save Complaint
            </button>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="assistant-card">

          <div className="assistant-header">

            <h2>
              ✦ AI Complaint Intake Assistant
            </h2>

            <span className="beta">
              BETA
            </span>

          </div>

          {/* FILE UPLOAD */}

          <div
            className="upload-box"
            onClick={() =>
              document
                .getElementById(
                  "complaint-file"
                )
                .click()
            }
          >

            <div className="upload-icon">
              ☁
            </div>

            <p>
              Drag & drop complaint document here
            </p>

            <span>
              or <b>click to browse</b>
            </span>

            <input
              id="complaint-file"
              type="file"
              accept=".pdf,.txt"
              style={{
                display: "none",
              }}
              onChange={
                handleFileUpload
              }
            />

          </div>

          <div className="or">

            <span></span>

            OR

            <span></span>

          </div>

          {/* PASTE */}

          <button
            className="paste-btn"
            onClick={() =>
              setShowPasteBox(true)
            }
          >
            ▤ &nbsp; Paste Complaint Text / Email
          </button>

          {/* PASTE PANEL */}

          {showPasteBox && (

            <div className="paste-panel">

              <h4>
                Paste Customer Complaint
              </h4>

              <textarea
                value={
                  complaintText
                }
                onChange={(e) =>
                  setComplaintText(
                    e.target.value
                  )
                }
                placeholder="Paste the customer complaint or email here..."
              />

              <div className="paste-actions">

                <button
                  className="cancel-btn"
                  onClick={() => {
                    setShowPasteBox(
                      false
                    );

                    setComplaintText(
                      ""
                    );
                  }}
                >
                  Cancel
                </button>

                <button
                  className="extract-btn"
                  onClick={
                    extractComplaint
                  }
                  disabled={extracting}
                >
                  {extracting
                    ? "Analyzing..."
                    : "Extract Complaint"}
                </button>

              </div>

            </div>

          )}

          {/* SUPPORTED FORMATS */}

          <div className="supported">

            <b>
              ⓘ Supported formats:
            </b>

            PDF, TXT

            <br />

            <b>
              Max file size:
            </b>

            10MB

          </div>

          {/* EXTRACTION PROGRESS */}

          <div className="extraction">

            <h4>
              EXTRACTION PROGRESS
            </h4>

            <div className="progress-row">

              <div className="progress">

                <div
                  className="progress-fill"
                  style={{
                    width: extracting
                      ? "70%"
                      : "10%",
                  }}
                ></div>

              </div>

              <span>
                {extracting
                  ? "70%"
                  : "10%"}
              </span>

            </div>

            <p>

              {extracting
                ? "AI is analyzing the complaint and extracting key details..."
                : "Analyzing document content and extracting key details..."}

            </p>

            <small>

              {extracting
                ? "Please wait..."
                : "Please wait, this may take a few moments."}

            </small>

          </div>

          {/* AI ASSISTANT */}

          <div className="ai-section">

            <h4>
              AI ASSISTANT
            </h4>

            <div className="ai-message">

              <div className="bot-icon">
                🤖
              </div>

              <p>

                Upload a complaint document
                or paste text above.

                <br />

                I will automatically extract
                the details and populate the
                form for you.

              </p>

            </div>

          </div>

          {/* CHAT */}

          <div className="chat-area">

            <input
              placeholder="Ask me anything about this complaint..."
            />

            <button>
              ➤
            </button>

          </div>

          <p className="disclaimer">

            AI responses may contain errors.
            Please verify information.

          </p>

        </div>

      </div>

    </div>
  );
}

export default App;