import { useState, useEffect, useRef, useCallback } from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

export default function CompanyCards({ data }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const loaderRef = useRef(null);

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0];
      if (target.isIntersecting) {
        setVisibleCount((prev) => Math.min(prev + 6, data.length));
      }
    },
    [data.length]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "200px",
      threshold: 0,
    });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [handleObserver]);

  useEffect(() => {
    setVisibleCount(6);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [data]);

  if (!data.length)
    return (
      <Typography variant="h6" sx={{ mt: 3, textAlign: "center" }}>
        No companies found.
      </Typography>
    );

  return (
    <>
      <Grid container spacing={3} justifyContent="center">
        {data.slice(0, visibleCount).map((company) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={company.id}
            sx={{ display: "flex" }}
          >
            <Card
              sx={{
                width: 250,
                minHeight: 250,
                borderRadius: 3,
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                background: "linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%)",
                "&:hover": { transform: "scale(1.04)", boxShadow: 8 },
                display: "flex",
                flexDirection: "column",
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  {/* {company.logo && (
                    <img
                      src={company.logo}
                      alt="logo"
                      style={{
                        width: 40,
                        height: 40,
                        marginRight: 8,
                        borderRadius: 6,
                      }}
                    />
                  )} */}
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {company.name}
                  </Typography>
                </Box>
                <Typography variant="body2">
                  Location: {company.location}, {company.country}{" "}
                  {company.flag && (
                    <img
                      src={company.flag}
                      alt="flag"
                      style={{ width: 20, height: 20, marginLeft: 4 }}
                    />
                  )}
                </Typography>
                <Typography variant="body2">
                  Industry: {company.industry}
                </Typography>
                <Typography variant="body2">
                  Employees: {company.employees}
                </Typography>
                <Typography variant="body2">
                  Founded: {company.founded}
                </Typography>
                <Typography variant="body2">
                  Revenue: {company.Revenue}
                </Typography>
                <Typography variant="body2">Type: {company.Type}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {visibleCount < data.length && (
        <Box
          ref={loaderRef}
          sx={{ display: "flex", justifyContent: "center", mt: 4 }}
        >
          <Typography variant="body2" color="text.secondary">
            Loading more companies...
          </Typography>
        </Box>
      )}
    </>
  );
}
