"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import SearchIcon from "@mui/icons-material/Search";
import JobCard from "@/components/JobCard";
import { JOBS, CATEGORIES, LOCATIONS, TAGS } from "@/data/jobs";

export default function JobsExplorer() {
  const searchParams = useSearchParams();

  const [keywords, setKeywords] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [activeTags, setActiveTags] = React.useState<string[]>([]);

  // Seed filters from the URL on first load (e.g. from the home search bar).
  React.useEffect(() => {
    setKeywords(searchParams.get("q") ?? "");
    setLocation(searchParams.get("location") ?? "");
    setCategory(searchParams.get("category") ?? "");
    const tag = searchParams.get("tag");
    setActiveTags(tag ? [tag] : []);
  }, [searchParams]);

  const toggleTag = (tag: string) =>
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );

  const clearAll = () => {
    setKeywords("");
    setLocation("");
    setCategory("");
    setActiveTags([]);
  };

  const filtered = React.useMemo(() => {
    const q = keywords.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesKeyword =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));
      const matchesLocation = !location || job.location === location;
      const matchesCategory = !category || job.category === category;
      const matchesTags =
        activeTags.length === 0 ||
        activeTags.every((t) => job.tags.includes(t));
      return matchesKeyword && matchesLocation && matchesCategory && matchesTags;
    });
  }, [keywords, location, category, activeTags]);

  const hasFilters =
    keywords || location || category || activeTags.length > 0;

  return (
    <Box>
      {/* Page header */}
      <Box sx={{ bgcolor: "primary.main", color: "#fff" }}>
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: "2rem", md: "2.6rem" } }}>
            Consulting jobs
          </Typography>
          <Typography sx={{ opacity: 0.85, mt: 1 }}>
            Browse and filter open roles across every practice area.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          {/* Filters sidebar */}
          <Grid item xs={12} md={3}>
            <Paper variant="outlined" sx={{ p: 2.5, position: { md: "sticky" }, top: 88 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography variant="h6" sx={{ fontSize: "1.1rem" }}>
                  Filters
                </Typography>
                {hasFilters && (
                  <Button size="small" onClick={clearAll}>
                    Clear
                  </Button>
                )}
              </Stack>

              <TextField
                fullWidth
                size="small"
                placeholder="Search keywords"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                select
                fullWidth
                size="small"
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                sx={{ mb: 2 }}
              >
                <MenuItem value="">All categories</MenuItem>
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                size="small"
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                sx={{ mb: 2 }}
              >
                <MenuItem value="">All locations</MenuItem>
                {LOCATIONS.map((loc) => (
                  <MenuItem key={loc} value={loc}>
                    {loc}
                  </MenuItem>
                ))}
              </TextField>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Tags
              </Typography>
              <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1}>
                {TAGS.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    clickable
                    color={activeTags.includes(tag) ? "secondary" : "default"}
                    variant={activeTags.includes(tag) ? "filled" : "outlined"}
                    onClick={() => toggleTag(tag)}
                  />
                ))}
              </Stack>
            </Paper>
          </Grid>

          {/* Results */}
          <Grid item xs={12} md={9}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {filtered.length} job{filtered.length === 1 ? "" : "s"} found
            </Typography>

            {filtered.length === 0 ? (
              <Paper
                variant="outlined"
                sx={{ p: 6, textAlign: "center", color: "text.secondary" }}
              >
                <Typography variant="h6" gutterBottom>
                  No jobs match your filters
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Try widening your search or clearing some filters.
                </Typography>
                <Button variant="outlined" onClick={clearAll}>
                  Clear filters
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {filtered.map((job) => (
                  <Grid item xs={12} key={job.id}>
                    <JobCard job={job} />
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
