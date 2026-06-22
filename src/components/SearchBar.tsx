"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import PlaceIcon from "@mui/icons-material/Place";
import CategoryIcon from "@mui/icons-material/Category";
import { CATEGORIES, LOCATIONS } from "@/data/jobs";

interface SearchBarProps {
  variant?: "hero" | "inline";
  defaultKeywords?: string;
  defaultLocation?: string;
  defaultCategory?: string;
}

export default function SearchBar({
  variant = "hero",
  defaultKeywords = "",
  defaultLocation = "",
  defaultCategory = "",
}: SearchBarProps) {
  const router = useRouter();
  const [keywords, setKeywords] = React.useState(defaultKeywords);
  const [location, setLocation] = React.useState(defaultLocation);
  const [category, setCategory] = React.useState(defaultCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keywords.trim()) params.set("q", keywords.trim());
    if (location) params.set("location", location);
    if (category) params.set("category", category);
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={variant === "hero" ? 8 : 0}
      sx={{
        p: { xs: 1.5, md: 2 },
        width: "100%",
        maxWidth: 920,
        borderRadius: 4,
        border: variant === "inline" ? "1px solid" : "none",
        borderColor: "divider",
      }}
    >
      <Grid container spacing={1.5} alignItems="center">
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            size="small"
            placeholder="Job title or keyword"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <TextField
            select
            fullWidth
            size="small"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PlaceIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            SelectProps={{ displayEmpty: true }}
          >
            <MenuItem value="">All locations</MenuItem>
            {LOCATIONS.map((loc) => (
              <MenuItem key={loc} value={loc}>
                {loc}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={6} md={3}>
          <TextField
            select
            fullWidth
            size="small"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CategoryIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            SelectProps={{ displayEmpty: true }}
          >
            <MenuItem value="">All categories</MenuItem>
            {CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={2}>
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            fullWidth
            size="large"
            sx={{ height: 40 }}
          >
            Search
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
