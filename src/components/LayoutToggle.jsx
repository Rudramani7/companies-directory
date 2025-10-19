import { Button, Box } from "@mui/material";

export default function LayoutToggle({ view, setView }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 2, mb: 2 }}>
      <Button
        variant={view === "table" ? "contained" : "outlined"}
        onClick={() => setView("table")}
        sx={{
          mr: 2,
          "&:hover": { backgroundColor: "#1976d2", color: "#fff" },
        }}
      >
        Table View
      </Button>
      <Button
        variant={view === "card" ? "contained" : "outlined"}
        onClick={() => setView("card")}
        sx={{
          "&:hover": { backgroundColor: "#1976d2", color: "#fff" },
        }}
      >
        Card View
      </Button>
    </Box>
  );
}
