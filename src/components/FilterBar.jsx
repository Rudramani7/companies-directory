import React, { useEffect } from "react";
import { Box, TextField, MenuItem, Autocomplete } from "@mui/material";

export default function FilterBar({
  companies = [],
  filters,
  setFilters,
  selectedField,
  setSelectedField,
  selectedValue,
  setSelectedValue,
}) {
  const fields = ["name", "location", "industry", "employees", "founded"];

  const fieldOptions = Array.from(
    new Set(
      (companies || [])
        .map((c) => String(c[selectedField] || ""))
        .filter((v) => v.trim() !== "")
    )
  );

  useEffect(() => {
    if (selectedValue) {
      setFilters({ [selectedField]: selectedValue });
    } else {
      setFilters({});
    }
  }, [selectedField, selectedValue, setFilters]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 2,
        mt: 2,
        mb: 3,
      }}
    >
      {/* Field Selector */}
      <TextField
        select
        label="Choose Filter Field"
        value={selectedField}
        onChange={(e) => {
          setSelectedField(e.target.value);
          setSelectedValue("");
        }}
        size="small"
        sx={{
          minWidth: 200,
          "& .MuiInputLabel-root": { color: "#8e24aa" },
          "& .MuiOutlinedInput-root": {
            borderRadius: "25px",
            "& fieldset": { borderColor: "#8e24aa" },
            "&:hover fieldset": { borderColor: "#8e24aa" },
            "&.Mui-focused fieldset": { borderColor: "#8e24aa" },
            height: 40,
          },
        }}
      >
        {fields.map((field) => (
          <MenuItem key={field} value={field}>
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </MenuItem>
        ))}
      </TextField>

      {/* Value Selector */}
      <Autocomplete
        freeSolo
        options={fieldOptions}
        value={selectedValue}
        onInputChange={(event, newInputValue) => setSelectedValue(newInputValue)}
        renderInput={(params) => (
          <TextField
            {...params}
            size="small"
            label={`Filter by ${selectedField.charAt(0).toUpperCase() + selectedField.slice(1)}`}
            sx={{
              minWidth: 220,
              "& .MuiInputLabel-root": { color: "#8e24aa" },
              "& .MuiOutlinedInput-root": {
                borderRadius: "25px",
                "& fieldset": { borderColor: "#8e24aa" },
                "&:hover fieldset": { borderColor: "#8e24aa" },
                "&.Mui-focused fieldset": { borderColor: "#8e24aa" },
                height: 40,
              },
            }}
          />
        )}
      />
    </Box>
  );
}
