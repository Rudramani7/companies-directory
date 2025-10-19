import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  TablePagination,
  Box,
} from "@mui/material";

export default function CompanyTable({
  data,
  order,
  orderBy,
  handleRequestSort,
  page,
  rowsPerPage,
  handleChangePage,
  handleChangeRowsPerPage,
}) {
  const sortedData = data.slice().sort((a, b) => {
    let aVal = a[orderBy];
    let bVal = b[orderBy];
    if (!isNaN(Number(aVal))) aVal = Number(aVal);
    if (!isNaN(Number(bVal))) bVal = Number(bVal);
    if (aVal < bVal) return order === "asc" ? -1 : 1;
    if (aVal > bVal) return order === "asc" ? 1 : -1;
    return 0;
  });

  if (data.length === 0)
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>No companies found.</Paper>
    );

  const columns = [
    { id: "sno", label: "S.No" },
    { id: "name", label: "Name" },
    { id: "location", label: "Location" },
    { id: "industry", label: "Industry" },
    { id: "employees", label: "Employees" },
    { id: "founded", label: "Founded" },
    { id: "CEO", label: "CEO" },
    { id: "Revenue", label: "Revenue" },
    { id: "Type", label: "Type" },
  ];

  return (
    <Paper sx={{ borderRadius: 3, overflowX: "auto" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#b3e5fc" }}>
              {columns.map((col) => (
                <TableCell key={col.id} sx={{ fontWeight: "bold" }}>
                  {col.id === "sno" ? (
                    col.label
                  ) : (
                    <TableSortLabel
                      active={orderBy === col.id}
                      direction={orderBy === col.id ? order : "asc"}
                      onClick={() => handleRequestSort(col.id)}
                    >
                      {col.label}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {sortedData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((company, index) => (
                <TableRow
                  key={company.id}
                  sx={{ "&:hover": { backgroundColor: "#e1f5fe" } }}
                >
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "bold",
                      }}
                    >
                      {/* {company.logo && (
                        <img
                          src={company.logo}
                          alt={`${company.name} logo`}
                          style={{
                            width: 30,
                            height: 30,
                            marginRight: 6,
                            borderRadius: 4,
                          }}
                        />
                      )} */}
                      {company.name}
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      {company.location}, {company.country}
                      {company.flag && (
                        <img
                          src={company.flag}
                          alt={`${company.country} flag`}
                          style={{ width: 20, height: 20, marginLeft: 6 }}
                        />
                      )}
                    </Box>
                  </TableCell>

                  <TableCell>{company.industry}</TableCell>
                  <TableCell>{company.employees}</TableCell>
                  <TableCell>{company.founded}</TableCell>
                  <TableCell>{company.CEO}</TableCell>
                  <TableCell>{company.Revenue}</TableCell>
                  <TableCell>{company.Type}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sortedData.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 20]}
      />
    </Paper>
  );
}
