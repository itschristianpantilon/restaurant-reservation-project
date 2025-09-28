import React, { useEffect, useState } from "react";
import { database, ref, auth, signOut, onValue, update } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import html2pdf from 'html2pdf.js';

function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate("/login");
      }
    });

    const reservationsRef = ref(database, "reservations");
    const unsubscribe = onValue(reservationsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const formattedData = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setReservations(formattedData);
      } else {
        setReservations([]);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // 🛠 Function to update status (with table assignment if accepted)
  const updateStatus = (id, status) => {
    if (status === "Accepted") {
      autoAssignTable(id);
    } else {
      const reservationRef = ref(database, `reservations/${id}`);
      update(reservationRef, { status });
    }
  };

  // 🪑 Auto-assign a free table (1–12) on the same date
  const autoAssignTable = (reservationId) => {
    const currentReservation = reservations.find(res => res.id === reservationId);
    if (!currentReservation) return;

    const { date } = currentReservation;

    // Find all tables already taken on that date
    const takenTables = reservations
      .filter(res => res.date === date && res.tableNumber)
      .map(res => res.tableNumber);

    // Look for a free table
    let assignedTable = null;
    for (let i = 1; i <= 12; i++) {
      if (!takenTables.includes(i)) {
        assignedTable = i;
        break;
      }
    }

    if (assignedTable) {
      const reservationRef = ref(database, `reservations/${reservationId}`);
      update(reservationRef, { status: "Accepted", tableNumber: assignedTable });
    } else {
      alert("No tables available for this date!");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const exportPDF = () => {
    const element = document.getElementById("reservations-table");
    if (element) {
      const options = {
        filename: 'reservations.pdf',
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
      };

      html2pdf().from(element).set(options).save();
    } else {
      console.error("Element not found!");
    }
  };

  // 📅 Get table assignments for today or selected day
  const getTableAssignments = () => {
    // You can also filter by today's date if needed
    const tableMap = {};

    for (let i = 1; i <= 12; i++) {
      tableMap[i] = null;
    }

    reservations
      .filter(res => res.status === "Accepted" && res.tableNumber)
      .forEach(res => {
        tableMap[res.tableNumber] = res;
      });

    return tableMap;
  };

  const tableAssignments = getTableAssignments();

  return (
    <div className="p-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
        <div className="flex">
          <button
            onClick={exportPDF}
            disabled={reservations.length === 0}
            className={`${reservations.length === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600"} text-white px-4 py-2 mb-4 mr-2`}
          >
            Download as PDF
          </button>
          <button onClick={handleLogout} className="bg-orange-500 text-white px-4 py-2 mb-4">
            Logout
          </button>
        </div>
      </div>

      {/* Reservations Table */}
      <div id="reservations-table">
        <table className="w-full border-collapse border border-gray-300 text-black">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Time</th>
              <th className="border p-2">Guests</th>
              <th className="border p-2">Requests</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Table</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {reservations.length > 0 ? (
              reservations.map((res) => (
                <tr key={res.id} className="text-center">
                  <td className="border p-2">{res.name}</td>
                  <td className="border p-2">{res.email}</td>
                  <td className="border p-2">{res.phone}</td>
                  <td className="border p-2">{res.date}</td>
                  <td className="border p-2">{res.time}</td>
                  <td className="border p-2">{res.guests}</td>
                  <td className="border p-2">{res.specialRequests || "None"}</td>
                  <td className="border p-2">
                    {res.status === "Accepted" ? (
                      <span className="text-green-500 font-bold">Accepted</span>
                    ) : res.status === "Rejected" ? (
                      <span className="text-red-500 font-bold">Rejected</span>
                    ) : (
                      <span className="text-yellow-500 font-bold">Pending</span>
                    )}
                  </td>
                  <td className="border p-2">{res.tableNumber ? `Table ${res.tableNumber}` : "-"}</td>
                  <td className="border p-2">
                    {res.status === "Pending" ? (
                      <>
                        <button
                          onClick={() => updateStatus(res.id, "Accepted")}
                          className="bg-green-500 text-white px-2 py-1 m-1"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(res.id, "Rejected")}
                          className="bg-red-500 text-white px-2 py-1 m-1"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-gray-500">No action needed</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center text-gray-500 p-4">
                  No reservations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 📊 Table Status Overview */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-4">Table Assignments</h3>
        <div className="grid grid-cols-4 gap-4">
          {Object.keys(tableAssignments).map((tableNum) => (
            <div key={tableNum} className="border rounded-lg p-4 shadow-md bg-gray-50">
              <h4 className="text-lg font-semibold mb-2">Table {tableNum}</h4>
              {tableAssignments[tableNum] ? (
                <div className="text-sm">
                  <p><strong>Name:</strong> {tableAssignments[tableNum].name}</p>
                  <p><strong>Date:</strong> {tableAssignments[tableNum].date}</p>
                  <p><strong>Time:</strong> {tableAssignments[tableNum].time}</p>
                </div>
              ) : (
                <p className="text-gray-500">Available</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
