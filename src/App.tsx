import { Routes, Route, Link, Navigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { EdgesPage } from "./pages/EdgesPage";
import { CurrentsPage } from "./pages/CurrentsPage";
import { HistoriesPage } from "./pages/HistoriesPage";

export default function App() {
  return (
    <Box>
      <header className="header-bar">
        <Link to="/">
          <Typography
            sx={{
              color: "white",
              fontFamily: "Monospace",
              letterSpacing: 1,
            }}
          >
            Edges Visualizer
          </Typography>
        </Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<EdgesPage />} />
          <Route path="/edges/:edgeId/currents" element={<CurrentsPage />} />
          <Route path="/edges/:edgeId/histories" element={<HistoriesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Box>
  );
}
