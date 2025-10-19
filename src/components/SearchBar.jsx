import { Box, TextField, MenuItem, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function RoundedSearch({
  search,
  setSearch,
  searchField,
  setSearchField,
}) {
  const options = [
    "All Fields",
    "name",
    "location",
    "industry",
    "employees",
    "founded",
  ];

  return (
    <Box display="flex" justifyContent="center" sx={{ mb: 3 }}>
      <Box
        display="flex"
        sx={{
          border: "1px solid #26a69a",
          borderRadius: "50px",
          overflow: "hidden",
          width: { xs: "100%", sm: 600 },
          backgroundColor: "#fff",
        }}
      >
        <TextField
          fullWidth
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          variant="standard"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#26a69a" }} />
              </InputAdornment>
            ),
            disableUnderline: true,
          }}
          sx={{
            px: 2,
            "& .MuiInputBase-input::placeholder": { color: "#26a69a" },
          }}
        />

        <TextField
          select
          value={searchField}
          onChange={(e) => setSearchField(e.target.value)}
          variant="standard"
          InputProps={{
            disableUnderline: true,
          }}
          sx={{
            width: 150,
            px: 2,
            borderLeft: "1px solid #26a69a",
          }}
        >
          {options.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </Box>
  );
}
