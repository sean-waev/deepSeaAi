import * as React from "react";
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import JobsExplorer from "@/components/JobsExplorer";

export const metadata: Metadata = {
  title: "Browse Consulting Jobs — deepsea.ai",
  description:
    "Search and filter open consulting roles by category, location, and tags on deepsea.ai.",
};

export default function JobsPage() {
  return (
    <React.Suspense
      fallback={
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress />
        </Box>
      }
    >
      <JobsExplorer />
    </React.Suspense>
  );
}
