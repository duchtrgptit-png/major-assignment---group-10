
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import FlightList from "./pages/flights/FlightList";
import AirlineList from "./pages/airlines/AirlineList";
import AircraftList from "./pages/aircrafts/AircraftList";
import AirportList from "./pages/airports/AirportList";

function App() {
  return (
    <BrowserRouter>
      <AdminLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/flights" replace />} />
          <Route path="/flights" element={<FlightList />} />
          <Route path="/airlines" element={<AirlineList />} />
          <Route path="/aircrafts" element={<AircraftList />} />
          <Route path="/airports" element={<AirportList />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}

export default App;
