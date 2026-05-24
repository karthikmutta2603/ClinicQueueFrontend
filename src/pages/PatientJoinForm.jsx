import React from "react";

export default function PatientJoinForm({
  name,
  phone,
  city,
  category,
  description,
  setName,
  setPhone,
  setCity,
  setCategory,
  setDescription,
  onSubmit,
  loading,
  error,
}) {
  return (
    <div className="space-y-4">
      <input
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
        placeholder="Enter patient name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <select
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Op">OP</option>
        <option value="Emergency">Emergency</option>
        <option value="Special">Special</option>
      </select>
      <textarea
        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <button
        onClick={onSubmit}
        disabled={loading}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Loading..." : "Next"}
      </button>

      {error ? <p className="text-red-600">{error}</p> : null}
    </div>
  );
}
