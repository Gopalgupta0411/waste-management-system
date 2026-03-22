// src/components/WasteComplaintForm.jsx
import React, { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import * as mobilenet from "@tensorflow-models/mobilenet";

function mapLabelToWasteType(label) {
  const lower = label.toLowerCase();

  if (
    lower.includes("bottle") ||
    lower.includes("plastic") ||
    lower.includes("packet") ||
    lower.includes("box") ||
    lower.includes("paper") ||
    lower.includes("cardboard")
  ) {
    return "dry";
  }

  if (
    lower.includes("food") ||
    lower.includes("banana") ||
    lower.includes("orange") ||
    lower.includes("apple") ||
    lower.includes("vegetable") ||
    lower.includes("fruit")
  ) {
    return "wet";
  }

  if (
    lower.includes("monitor") ||
    lower.includes("laptop") ||
    lower.includes("keyboard") ||
    lower.includes("phone") ||
    lower.includes("television")
  ) {
    return "e-waste";
  }

  if (
    lower.includes("syringe") ||
    lower.includes("hospital") ||
    lower.includes("mask") ||
    lower.includes("bandage")
  ) {
    return "medical";
  }

  return "unknown";
}

const WasteComplaintForm = () => {
  const [model, setModel] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [aiLabel, setAiLabel] = useState("");
  const [wasteType, setWasteType] = useState("unknown");
  const [probability, setProbability] = useState(null);
  const [form, setForm] = useState({
    userName: "",
    location: "",
    wardNumber: "",
    description: "",
    priority: "medium",
  });

  // 1) MobileNet model load once
  useEffect(() => {
    const loadModel = async () => {
      const loadedModel = await mobilenet.load();
      setModel(loadedModel);
      console.log("✅ MobileNet loaded on frontend");
    };
    loadModel();
  }, []);

  // 2) Jab user image select kare
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);

    if (!model) {
      alert("Model abhi load ho raha hai, thodi der baad try karein.");
      return;
    }

    // Temporary image element create karke classify karenge
    const img = new Image();
    img.src = previewUrl;
    img.onload = async () => {
      const predictions = await model.classify(img); // top-3
      console.log("Predictions:", predictions);

      if (predictions && predictions.length > 0) {
        const top = predictions[0];
        setAiLabel(top.className);
        setProbability(top.probability);

        const wt = mapLabelToWasteType(top.className);
        setWasteType(wt);
      }
    };
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 3) Form submit → backend ko send (image + AI result)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select an image");
      return;
    }

    const data = new FormData();
    data.append("image", imageFile);
    data.append("userName", form.userName);
    data.append("location", form.location);
    data.append("wardNumber", form.wardNumber);
    data.append("description", form.description);
    data.append("priority", form.priority);

    // AI se jo mila:
    data.append("autoDetectedWasteLabel", aiLabel);
    data.append("wasteType", wasteType);

    try {
      const res = await fetch("http://localhost:5002/api/complaints/with-image", {
        method: "POST",
        body: data,
      });

      const json = await res.json();
      console.log("Response:", json);

      if (!res.ok) {
        alert("Error: " + json.message);
      } else {
        alert("Complaint created with AI detection: " + wasteType.toUpperCase());
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <h2>Waste Complaint Form (AI Assisted)</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Your Name</label>
          <input
            name="userName"
            value={form.userName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Ward Number</label>
          <input
            name="wardNumber"
            value={form.wardNumber}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label>Upload Waste Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {imagePreview && (
          <div style={{ marginTop: 10 }}>
            <img
              src={imagePreview}
              alt="preview"
              style={{ maxWidth: "100%", maxHeight: 200 }}
            />
          </div>
        )}

        {aiLabel && (
          <div style={{ marginTop: 10 }}>
            <p>
              <b>AI Label:</b> {aiLabel}
            </p>
            <p>
              <b>Mapped Waste Type:</b> {wasteType.toUpperCase()}
            </p>
            {probability && (
              <p>
                <b>Confidence:</b> {(probability * 100).toFixed(2)}%
              </p>
            )}
          </div>
        )}

        <button type="submit" style={{ marginTop: 10 }}>
          Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default WasteComplaintForm;
