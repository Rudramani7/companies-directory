import { useState, useEffect, useMemo } from "react";
import {
  Container,
  ButtonGroup,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import CompanyTable from "../components/CompanyTable";
import CompanyCards from "../components/CompanyCards";

export default function MainPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [view, setView] = useState(localStorage.getItem("view") || "table");
  const [search, setSearch] = useState(localStorage.getItem("search") || "");
  const [searchField, setSearchField] = useState(
    localStorage.getItem("searchField") || "All Fields"
  );
  const [filters, setFilters] = useState(
    JSON.parse(localStorage.getItem("filters") || "{}")
  );
  const [filterField, setFilterField] = useState("name");
  const [filterValue, setFilterValue] = useState("");

  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);

  useEffect(() => {
    fetch("/data/companies.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load company data");
        return res.json();
      })
      .then((data) => {
        setCompanies(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("view", view);
    localStorage.setItem("search", search);
    localStorage.setItem("searchField", searchField);
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [view, search, searchField, filters]);

  useEffect(() => {
    setPage(0);
  }, [search, searchField, filters, filterField, filterValue]);

  const handleRequestSort = (col) => {
    const isAsc = orderBy === col && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(col);
  };

  const filtered = useMemo(() => {
    const searchStr = search.toLowerCase();
    return companies.filter((company) => {
      const matchesSearch =
        !searchStr ||
        (searchField === "All Fields"
          ? Object.values(company).join(" ").toLowerCase().includes(searchStr)
          : String(company[searchField]).toLowerCase().includes(searchStr));
      const matchesFilters = Object.keys(filters).every(
        (key) => !filters[key] || String(company[key]) === String(filters[key])
      );
      return matchesSearch && matchesFilters;
    });
  }, [companies, search, searchField, filters]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const aVal = String(a[orderBy] || "").toLowerCase();
      const bVal = String(b[orderBy] || "").toLowerCase();
      if (aVal < bVal) return order === "asc" ? -1 : 1;
      if (aVal > bVal) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, order, orderBy]);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box sx={{ textAlign: "center", mt: 6, color: "error.main" }}>
        Error loading data: {error}
      </Box>
    );

  const resetFilters = () => {
    setSearch("");
    setSearchField("All Fields");
    setFilters({});
    setFilterField("name");
    setFilterValue("");
    setOrder("asc");
    setOrderBy("name");
    setPage(0);
    setRowsPerPage(6);
  };

  return (
    <Container sx={{ mt: 4 }}>
      {/* Toggle Buttons */}
      <Box display="flex" justifyContent="center" mb={3}>
        <ButtonGroup
          sx={{ borderRadius: "50px", overflow: "hidden", boxShadow: 2 }}
        >
          <Button
            variant={view === "table" ? "contained" : "outlined"}
            onClick={() => {
              setView("table");
              resetFilters();
            }}
            sx={{
              borderRadius: "50px",
              px: 4,
              background:
                view === "table"
                  ? "linear-gradient(45deg, #26a69a, #00796b)"
                  : "#fff",
              color: view === "table" ? "#fff" : "#00796b",
              fontWeight: "bold",
              "&:hover": {
                background: "linear-gradient(45deg, #2bbbad, #00695c)",
                color: "#fff",
              },
            }}
          >
            Table View
          </Button>

          <Button
            variant={view === "card" ? "contained" : "outlined"}
            onClick={() => {
              setView("card");
              resetFilters();
            }}
            sx={{
              borderRadius: "50px",
              px: 4,
              background:
                view === "card"
                  ? "linear-gradient(45deg, #8e24aa, #6a1b9a)"
                  : "#fff",
              color: view === "card" ? "#fff" : "#6a1b9a",
              fontWeight: "bold",
              "&:hover": {
                background: "linear-gradient(45deg, #9c27b0, #4a148c)",
                color: "#fff",
              },
            }}
          >
            Card View
          </Button>
        </ButtonGroup>
      </Box>

      {/* Search & Filter */}
      <Box
        display="flex"
        flexWrap="wrap"
        gap={2}
        justifyContent="center"
        alignItems="center"
      >
        <SearchBar
          search={search}
          setSearch={setSearch}
          searchField={searchField}
          setSearchField={setSearchField}
        />
        <FilterBar
          companies={companies}
          filters={filters}
          setFilters={setFilters}
          selectedField={filterField}
          setSelectedField={setFilterField}
          selectedValue={filterValue}
          setSelectedValue={setFilterValue}
        />
      </Box>

      {view === "table" ? (
        <CompanyTable
          data={sorted}
          order={order}
          orderBy={orderBy}
          handleRequestSort={handleRequestSort}
          page={page}
          rowsPerPage={rowsPerPage}
          handleChangePage={(e, newPage) => setPage(newPage)}
          handleChangeRowsPerPage={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      ) : (
        <CompanyCards data={sorted} />
      )}
    </Container>
  );
}
