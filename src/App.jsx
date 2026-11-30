import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Checklist from "./pages/Checklist.jsx";
import DocPage from "./pages/DocPage.jsx";
import Patching from "./pages/Patching.jsx";
import Schedule from "./pages/Schedule.jsx";
import { equipment, connection, cutting } from "./data/docs.js";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="checklist" element={<Checklist />} />
        <Route path="equipment" element={<DocPage doc={equipment} />} />
        <Route path="connection" element={<DocPage doc={connection} />} />
        <Route path="patching" element={<Patching />} />
        <Route path="cutting" element={<DocPage doc={cutting} />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
