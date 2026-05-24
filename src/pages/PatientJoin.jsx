import React, { useState } from "react";
import { api } from "../services/api";
import PatientJoinForm from "./PatientJoinForm";

export default function PatientJoin() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState("FORM");

  const validateAndPrepare = () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();
    const trimmedCategory = category.trim();
    const trimmedDescription = description.trim();

    if (
      !trimmedName ||
      !trimmedPhone ||
      !trimmedCity ||
      !trimmedCategory ||
      !trimmedDescription
    ) {
      setError("Name, phone, city, category ,and description are required.");
      return null;
    }

    // Frontend validations (must match backend expectations)
    if (trimmedName.length < 2 || !/^[a-zA-Z ]+$/.test(trimmedName)) {
      setError("Enter a valid patient name (letters and spaces only).");
      return null;
    }

    const normalizedPhone = trimmedPhone
      .replaceAll(/[\s\-()]/g, "")
      .replaceAll(/\D/g, "");
    if (!/^\d{10,15}$/.test(normalizedPhone)) {
      setError("Phone must be 10 to 15 digits.");
      return null;
    }

    if (trimmedCity.length < 2) {
      setError("City is too short.");
      return null;
    }

    return {
      trimmedName,
      normalizedPhone,
      trimmedCity,
      trimmedCategory,
      trimmedDescription,
    };
  };

  const onNext = async () => {
    setError("");
    const prepared = validateAndPrepare();
    if (!prepared) return;
    setStep("SUMMARY");
  };

  const join = async () => {
    const prepared = validateAndPrepare();
    if (!prepared) return;

    setLoading(true);
    setError("");
    try {
      const res = await api.post("/queue/join", {
        patientName: prepared.trimmedName,
        patientPhone: prepared.normalizedPhone,
        patientCity: prepared.trimmedCity,
        patientCategory: prepared.trimmedCategory,
        patientDescription: prepared.trimmedDescription,
      });

      setToken(res.data.tokenNumber);
      setStep("FORM");
    } catch (e) {
      const msg =
        e?.response?.data?.message || "Unable to join queue. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800">Join Queue</h1>
          <p className="text-gray-500 mt-2">Get your token.</p>

          <div className="mt-6 space-y-4">
            {!token ? (
              step === "FORM" ? (
                <PatientJoinForm
                  name={name}
                  phone={phone}
                  city={city}
                  category={category}
                  description={description}
                  setName={setName}
                  setPhone={setPhone}
                  setCity={setCity}
                  setCategory={setCategory}
                  setDescription={setDescription}
                  onSubmit={onNext}
                  loading={loading}
                  error={error}
                />
              ) : (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-800">Summary</h2>
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2">
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-gray-600">Name</div>
                      <div className="font-semibold text-gray-800 text-right">
                        {name.trim()}
                      </div>

                      <div className="text-gray-600">Phone</div>
                      <div className="font-semibold text-gray-800 text-right">
                        {phone.trim()}
                      </div>

                      <div className="text-gray-600">City</div>
                      <div className="font-semibold text-gray-800 text-right">
                        {city.trim()}
                      </div>

                      <div className="text-gray-600">Category</div>
                      <div className="font-semibold text-gray-800 text-right">
                        {category.trim()}
                      </div>

                      <div className="text-gray-600">Description</div>
                      <div className="font-semibold text-gray-800 text-right break-words">
                        {description.trim()}
                      </div>
                    </div>
                  </div>

                  {error ? <p className="text-red-600">{error}</p> : null}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setStep("FORM");
                      }}
                      className="flex-1 text-center bg-gray-200 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-300"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={join}
                      disabled={loading}
                      className="flex-1 text-center bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60"
                    >
                      {loading ? "Joining..." : "Join Queue"}
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="space-y-3">
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <p className="text-gray-600">Your token number</p>
                  <p className="text-5xl font-bold text-yellow-700 mt-1">
                    #{token}
                  </p>
                </div>

                <p className="text-gray-500 text-sm">Keep this token number.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
