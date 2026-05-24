import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import PatientJoin from "../pages/PatientJoin";
function ClinicAdmin() {
  const [queue, setQueue] = useState([]);
  const [name, setName] = useState("");

  const loadQueue = async () => {
    const response = await api.get("/queue");
    setQueue(response.data);
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const nextPatient = async () => {
    await api.post("/queue/next");
    loadQueue();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Clinic Queue</h1>

              <p className="text-gray-500 mt-2">
                Smart Patient Flow Management
              </p>
            </div>
          </div>

          <div className="flex gap-4 mb-8">
            <input
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none"
              placeholder="Enter patient name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button
              onClick={nextPatient}
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
            >
              Next Patient
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-gray-500">Total Patients</h3>
              <p className="text-4xl font-bold mt-2">{queue.length}</p>
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6">
              <h3 className="text-gray-500">Waiting</h3>
              <p className="text-4xl font-bold mt-2">
                {queue.filter((q) => q.status === "WAITING").length}
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="text-gray-500">Completed</h3>
              <p className="text-4xl font-bold mt-2">
                {queue.filter((q) => q.status === "COMPLETED").length}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {queue.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-2xl font-bold">
                    Token #{item.tokenNumber}
                  </h2>
                  <p className="text-gray-600 mt-1">{item.patientName}</p>
                </div>

                <div className="text-right">
                  <div
                    className={`
                    px-4 py-2 rounded-full text-sm font-semibold
                    ${
                      item.status === "WAITING"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }
                  `}
                  >
                    {item.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");

  if (path === "/patient/join") {
    return <PatientJoin />;
  }
  return <ClinicAdmin />;
}
