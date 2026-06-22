import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PlaceIcon from "@mui/icons-material/Place";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PaymentsIcon from "@mui/icons-material/Payments";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { JOBS, getJobById } from "@/data/jobs";

export function generateStaticParams() {
  return JOBS.map((job) => ({ id: job.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const job = getJobById(params.id);
  if (!job) return { title: "Job not found — deepsea.ai" };
  return {
    title: `${job.title} at ${job.company} — deepsea.ai`,
    description: job.summary,
  };
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = getJobById(params.id);
  if (!job) notFound();

  const related = JOBS.filter(
    (j) => j.category === job.category && j.id !== job.id
  ).slice(0, 3);

  return (
    <Box>
      {/* Header */}
      <Box sx={{ bgcolor: "primary.main", color: "#fff" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Button
            component={Link}
            href="/jobs"
            startIcon={<ArrowBackIcon />}
            sx={{ color: "rgba(255,255,255,0.85)", mb: 3 }}
          >
            Back to all jobs
          </Button>
          <Stack direction="row" spacing={2.5} alignItems="center">
            <Avatar
              variant="rounded"
              sx={{ bgcolor: "secondary.main", width: 64, height: 64, fontWeight: 700, fontSize: 24 }}
            >
              {job.companyLogo}
            </Avatar>
            <Box>
              <Typography variant="h3" sx={{ fontSize: { xs: "1.6rem", md: "2.4rem" } }}>
                {job.title}
              </Typography>
              <Typography sx={{ opacity: 0.9, mt: 0.5 }}>
                {job.company}
              </Typography>
            </Box>
          </Stack>
          <Stack
            direction="row"
            flexWrap="wrap"
            useFlexGap
            spacing={3}
            sx={{ mt: 3, opacity: 0.92 }}
          >
            <Meta icon={<PlaceIcon fontSize="small" />} label={job.location} />
            <Meta icon={<WorkOutlineIcon fontSize="small" />} label={job.type} />
            <Meta icon={<PaymentsIcon fontSize="small" />} label={job.salary} />
            <Meta icon={<AccessTimeIcon fontSize="small" />} label={`Posted ${job.postedAgo}`} />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          {/* Main content */}
          <Grid item xs={12} md={8}>
            <Section title="About the role">
              {job.description.map((p, i) => (
                <Typography key={i} variant="body1" color="text.secondary" paragraph>
                  {p}
                </Typography>
              ))}
            </Section>

            <Section title="What you'll do">
              <BulletList items={job.responsibilities} />
            </Section>

            <Section title="What you'll bring">
              <BulletList items={job.requirements} />
            </Section>

            <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} sx={{ mt: 2 }}>
              <Chip
                label={job.category}
                sx={{ bgcolor: "primary.main", color: "#fff" }}
              />
              {job.tags.map((tag) => (
                <Chip key={tag} label={tag} variant="outlined" />
              ))}
            </Stack>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Paper
              variant="outlined"
              sx={{ p: 3, position: { md: "sticky" }, top: 88 }}
            >
              <Typography variant="h6" gutterBottom>
                Interested?
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Submit your application and the {job.company} team will be in
                touch.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                fullWidth
                sx={{ mb: 1.5 }}
              >
                Apply now
              </Button>
              <Button variant="outlined" size="large" fullWidth>
                Save job
              </Button>

              <Divider sx={{ my: 3 }} />

              <Typography variant="subtitle2" gutterBottom>
                Job overview
              </Typography>
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                <Overview label="Company" value={job.company} />
                <Overview label="Location" value={job.location} />
                <Overview label="Type" value={job.type} />
                <Overview label="Remote" value={job.remote ? "Yes" : "On-site"} />
                <Overview label="Salary" value={job.salary} />
                <Overview label="Category" value={job.category} />
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Related */}
        {related.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Typography variant="h5" gutterBottom>
              Similar roles
            </Typography>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              {related.map((r) => (
                <Grid item xs={12} sm={6} md={4} key={r.id}>
                  <Paper
                    component={Link}
                    href={`/jobs/${r.id}`}
                    variant="outlined"
                    sx={{
                      p: 2.5,
                      display: "block",
                      textDecoration: "none",
                      color: "inherit",
                      height: "100%",
                      transition: "border-color 200ms ease",
                      "&:hover": { borderColor: "secondary.main" },
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {r.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {r.company} · {r.location}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
}

function Meta({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Stack direction="row" spacing={0.75} alignItems="center">
      {icon}
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontSize: "1.3rem", mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <List disablePadding>
      {items.map((item, i) => (
        <ListItem key={i} disableGutters alignItems="flex-start" sx={{ py: 0.5 }}>
          <ListItemIcon sx={{ minWidth: 34, mt: 0.3 }}>
            <CheckCircleOutlineIcon color="secondary" fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary={item}
            primaryTypographyProps={{ color: "text.secondary" }}
          />
        </ListItem>
      ))}
    </List>
  );
}

function Overview({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={2}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, textAlign: "right" }}>
        {value}
      </Typography>
    </Stack>
  );
}
