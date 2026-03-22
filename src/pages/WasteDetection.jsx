// src/pages/WasteDetection.jsx
import React, { useEffect, useState } from "react";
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
    return "Dry Waste";
  }

  if (
    lower.includes("food") ||
    lower.includes("banana") ||
    lower.includes("orange") ||
    lower.includes("apple") ||
    lower.includes("vegetable") ||
    lower.includes("fruit")
  ) {
    return "Wet / Organic Waste";
  }

  if (
    lower.includes("monitor") ||
    lower.includes("laptop") ||
    lower.includes("keyboard") ||
    lower.includes("phone") ||
    lower.includes("television")
  ) {
    return "E-Waste";
  }

  if (
    lower.includes("syringe") ||
    lower.includes("hospital") ||
    lower.includes("mask") ||
    lower.includes("bandage")
  ) {
    return "Medical Waste";
  }

  return "Unknown / Mixed Waste";
}

const WasteDetection = () => {
  const [model, setModel] = useState(null);
  const [loadingModel, setLoadingModel] = useState(true);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loadingPrediction, setLoadingPrediction] = useState(false);
  const [error, setError] = useState("");

  // ---- 1) Model load on page open ----
  useEffect(() => {
    const loadModel = async () => {
      try {
        setLoadingModel(true);
        const loadedModel = await mobilenet.load();
        setModel(loadedModel);
        console.log("✅ MobileNet loaded on frontend");
      } catch (err) {
        console.error(err);
        setError("Failed to load AI model. Please refresh the page.");
      } finally {
        setLoadingModel(false);
      }
    };

    loadModel();
  }, []);

  // ---- 2) When user selects image ----
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setResult(null);

    const url = URL.createObjectURL(file);
    setImagePreview(url);

    if (!model) {
      setError("Model is still loading. Please wait a moment and try again.");
      return;
    }

    const img = new Image();
    img.src = url;

    img.onload = async () => {
      try {
        setLoadingPrediction(true);
        const predictions = await model.classify(img); // top-3

        if (!predictions || predictions.length === 0) {
          setError("No prediction received from model.");
          return;
        }

        const top = predictions[0];
        const wasteCategory = mapLabelToWasteType(top.className);

        setResult({
          label: top.className,
          probability: (top.probability * 100).toFixed(2),
          wasteCategory,
        });
      } catch (err) {
        console.error(err);
        setError("Error while running prediction.");
      } finally {
        setLoadingPrediction(false);
      }
    };
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">
        AI Waste Detection & Classification
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Upload box */}
        <div className="bg-white shadow rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Upload an image</h2>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full border rounded p-2"
          />

          {loadingModel && (
            <p className="text-sm text-gray-500 mt-3">
            
            </p>
          )}

          {imagePreview && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Preview:</p>
              <img
                src={imagePreview}
                alt="Uploaded preview"
                className="max-h-64 rounded-lg border"
              />
            </div>
          )}
        </div>

        {/* Right: Result box */}
        <div className="bg-white shadow rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Detection Result</h2>

          {!imagePreview && !result && !error && (
            <p className="text-gray-500">
              Upload an image to see detection result.
            </p>
          )}

          {loadingPrediction && (
            <p className="text-gray-500">Analyzing image with AI...</p>
          )}

          {error && (
            <p className="text-red-500 text-sm mt-2">
              {error}
            </p>
          )}

          {result && !loadingPrediction && (
            <div className="space-y-2">
              <p>
                <span className="font-semibold">AI Label:</span>{" "}
                {result.label}
              </p>
              <p>
                <span className="font-semibold">Waste Category:</span>{" "}
                {result.wasteCategory}
              </p>
              <p>
                <span className="font-semibold">Confidence:</span>{" "}
                {result.probability}%
              </p>
             
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WasteDetection;
