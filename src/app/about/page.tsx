import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import ExploreIcon from "@mui/icons-material/Explore";
import InsightsIcon from "@mui/icons-material/Insights";
import GroupsIcon from "@mui/icons-material/Groups";
import VerifiedIcon from "@mui/icons-material/Verified";

export const metadata: Metadata = {
  title: "About — deepsea.ai",
  description:
    "deepsea.ai is the consulting job board that goes deeper, connecting top talent with leading firms.",
};

const VALUES = [
  {
    icon: <ExploreIcon />,
    title: "Go deeper",
    body: "We surface roles and insights beyond what a typical job board offers, so you can make decisions with real depth.",
  },
  {
    icon: <InsightsIcon />,
    title: "Radical transparency",
    body: "Clear compensation ranges, honest role descriptions, and no recruiter spam — ever.",
  },
  {
    icon: <GroupsIcon />,
    title: "Community first",
    body: "We are built by consultants, for consultants, with a community that helps you grow your career.",
  },
  {
    icon: <VerifiedIcon />,
    title: "Quality over quantity",
    body: "Every firm and role on deepsea.ai is curated, so you only see opportunities worth your time.",
  },
];

const TEAM = [
  { name: "Marina Cole", role: "Founder & CEO", initials: "MC" },
  { name: "Devon Reyes", role: "Head of Partnerships", initials: "DR" },
  { name: "Priya Nair", role: "Lead Product Designer", initials: "PN" },
  { name: "Sam Okafor", role: "Engineering Lead", initials: "SO" },
];

export default function AboutPage() {
  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          background: "linear-gradient(120deg, #05182b 0%, #0a2540 55%, #0492aa 100%)",
          color: "#fff",
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
          <Typography
            variant="overline"
            sx={{ color: "secondary.light", fontWeight: 700, letterSpacing: 1.5 }}
          >
            About deepsea.ai
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: "2.2rem", md: "3rem" }, maxWidth: 760, mt: 1 }}
          >
            The consulting job board that goes deeper.
          </Typography>
          <Typography sx={{ opacity: 0.9, maxWidth: 640, mt: 2, fontSize: "1.1rem" }}>
            We connect exceptional strategy, operations, and analytics talent
            with the firms shaping the future of business — with transparency,
            curation, and care.
          </Typography>
        </Container>
      </Box>

      {/* Mission */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" gutterBottom>
              Our mission
            </Typography>
            <Typography color="text.secondary" paragraph>
              The consulting hiring market is noisy, opaque, and exhausting to
              navigate. deepsea.ai exists to change that. We bring together the
              best consulting opportunities into one clear, trustworthy place.
            </Typography>
            <Typography color="text.secondary" paragraph>
              Whether you are a new analyst charting your first move or a partner
              looking for your next challenge, we help you dive in with
              confidence.
            </Typography>
            <Button
              component={Link}
              href="/jobs"
              variant="contained"
              color="secondary"
              size="large"
              sx={{ mt: 1 }}
            >
              Explore open roles
            </Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {[
                { value: "2,300+", label: "Open roles" },
                { value: "180+", label: "Hiring firms" },
                { value: "45k", label: "Placements" },
                { value: "98%", label: "Candidate satisfaction" },
              ].map((s) => (
                <Grid item xs={6} key={s.label}>
                  <Paper
                    variant="outlined"
                    sx={{ p: 3, textAlign: "center", height: "100%" }}
                  >
                    <Typography variant="h4" color="secondary.main">
                      {s.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {s.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Values */}
      <Box sx={{ bgcolor: "background.default" }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Typography variant="h4" textAlign="center" gutterBottom>
            What we stand for
          </Typography>
          <Typography
            color="text.secondary"
            textAlign="center"
            sx={{ maxWidth: 600, mx: "auto", mb: 5 }}
          >
            The principles that guide everything we build.
          </Typography>
          <Grid container spacing={3}>
            {VALUES.map((value) => (
              <Grid item xs={12} sm={6} md={3} key={value.title}>
                <Paper variant="outlined" sx={{ p: 3, height: "100%" }}>
                  <Avatar sx={{ bgcolor: "secondary.main", mb: 2 }}>
                    {value.icon}
                  </Avatar>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: "1.1rem" }}>
                    {value.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {value.body}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" textAlign="center" gutterBottom>
          Meet the crew
        </Typography>
        <Typography
          color="text.secondary"
          textAlign="center"
          sx={{ maxWidth: 600, mx: "auto", mb: 5 }}
        >
          A small team of consultants, designers, and engineers on a mission.
        </Typography>
        <Grid container spacing={3}>
          {TEAM.map((member) => (
            <Grid item xs={6} md={3} key={member.name}>
              <Stack alignItems="center" textAlign="center" spacing={1.5}>
                <Avatar
                  sx={{
                    width: 96,
                    height: 96,
                    bgcolor: "primary.main",
                    fontSize: 32,
                    fontWeight: 700,
                  }}
                >
                  {member.initials}
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.role}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
