import * as React from "react";
import Link from "next/link";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import PlaceIcon from "@mui/icons-material/Place";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PaymentsIcon from "@mui/icons-material/Payments";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import type { Job } from "@/data/jobs";

export default function JobCard({ job }: { job: Job }) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
          borderColor: "secondary.main",
        },
      }}
    >
      <CardActionArea
        component={Link}
        href={`/jobs/${job.id}`}
        sx={{ height: "100%", alignItems: "stretch" }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start" mb={1.5}>
            <Avatar
              variant="rounded"
              sx={{ bgcolor: "primary.main", fontWeight: 700, width: 48, height: 48 }}
            >
              {job.companyLogo}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h6" sx={{ fontSize: "1.05rem", lineHeight: 1.3 }}>
                {job.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {job.company}
              </Typography>
            </Box>
            {job.remote && (
              <Chip
                label="Remote"
                size="small"
                color="secondary"
                sx={{ ml: "auto", fontWeight: 600 }}
              />
            )}
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {job.summary}
          </Typography>

          <Stack
            direction="row"
            flexWrap="wrap"
            useFlexGap
            spacing={2}
            sx={{ color: "text.secondary", mb: 2 }}
          >
            <Meta icon={<PlaceIcon fontSize="inherit" />} label={job.location} />
            <Meta icon={<WorkOutlineIcon fontSize="inherit" />} label={job.type} />
            <Meta icon={<PaymentsIcon fontSize="inherit" />} label={job.salary} />
            <Meta icon={<AccessTimeIcon fontSize="inherit" />} label={job.postedAgo} />
          </Stack>

          <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1}>
            <Chip
              label={job.category}
              size="small"
              sx={{ bgcolor: "primary.main", color: "#fff" }}
            />
            {job.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" />
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

function Meta({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ fontSize: 14 }}>
      <Box sx={{ display: "flex", fontSize: 16 }}>{icon}</Box>
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}
