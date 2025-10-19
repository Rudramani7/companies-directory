import { AppBar, Toolbar, Typography, Box } from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="sticky"
      sx={{
        top: 0,
        zIndex: 1200,
        background: "linear-gradient(90deg, #26a69a, #8e24aa)",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          variant="h5"
          component="div"
          sx={{
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          Companies Directory
        </Typography>
        <Box>
          <Typography variant="body1" sx={{ fontStyle: "italic" }}>
            Explore & Filter Companies
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
