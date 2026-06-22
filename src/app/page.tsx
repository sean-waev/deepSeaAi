import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HeroCarousel from "@/components/HeroCarousel";
import SearchBar from "@/components/SearchBar";
import JobCard from "@/components/JobCard";
import { HERO_SLIDES } from "@/data/carousel";
import { JOBS, CATEGORIES } from "@/data/jobs";

const STATS = [
  { value: "2,300+", label: "Open consulting roles" },
  { value: "180+", label: "Hiring firms" },
  { value: "45k", label: "Candidates placed" },
  { value: "6", label: "Practice areas" },
];

function categoryCount(category: string) {
  return JOBS.filter((j) => j.category === category).length;
}

export default function HomePage() {
  const featured = JOBS.slice(0, 6);

  return (
    <Box>
      <HeroCarousel slides={HERO_SLIDES}>
        <SearchBar variant="hero" />
      </HeroCarousel>

      {/* Stats */}
      <Box sx={{ bgcolor: "primary.main", color: "#fff" }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Grid container spacing={2}>
            {STATS.map((stat) => (
              <Grid item xs={6} md={3} key={stat.label} textAlign="center">
                <Typography variant="h4" sx={{ color: "secondary.light" }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.85 }}>
                  {stat.label}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Categories */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <SectionHeading
          eyebrow="Browse by practice"
          title="Explore consulting categories"
          subtitle="Find the roles that match your expertise across every corner of the industry."
        />
        <Grid container spacing={2.5}>
          {CATEGORIES.map((category) => (
            <Grid item xs={12} sm={6} md={4} key={category}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardActionArea
                  component={Link}
                  href={`/jobs?category=${encodeURIComponent(category)}`}
                  sx={{ p: 3, height: "100%" }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      variant="rounded"
                      sx={{ bgcolor: "secondary.main", width: 52, height: 52 }}
                    >
                      {category.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontSize: "1.05rem" }}>
                        {category}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {categoryCount(category)} open role
                        {categoryCount(category) === 1 ? "" : "s"}
                      </Typography>
                    </Box>
                  </Stack>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured jobs */}
      <Box sx={{ bgcolor: "background.default" }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "flex-end" }}
            spacing={2}
            mb={4}
          >
            <SectionHeading
              eyebrow="Latest openings"
              title="Featured consulting jobs"
              subtitle="Fresh roles from leading firms, updated daily."
              noMargin
            />
            <Button
              component={Link}
              href="/jobs"
              endIcon={<ArrowForwardIcon />}
              variant="outlined"
              color="primary"
            >
              View all jobs
            </Button>
          </Stack>
          <Grid container spacing={3}>
            {featured.map((job) => (
              <Grid item xs={12} md={6} key={job.id}>
                <JobCard job={job} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            background:
              "linear-gradient(120deg, #0a2540 0%, #0492aa 100%)",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" mb={1.5}>
            Hiring exceptional consultants?
          </Typography>
          <Typography sx={{ opacity: 0.9, maxWidth: 560, mx: "auto", mb: 3 }}>
            Post your roles on deepsea.ai and reach a deep pool of strategy,
            operations, and analytics talent.
          </Typography>
          <Button
            component={Link}
            href="/jobs"
            variant="contained"
            color="secondary"
            size="large"
          >
            Post a Job
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  noMargin,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  noMargin?: boolean;
}) {
  return (
    <Box sx={{ mb: noMargin ? 0 : 4 }}>
      <Typography
        variant="overline"
        sx={{ color: "secondary.main", fontWeight: 700, letterSpacing: 1.5 }}
      >
        {eyebrow}
      </Typography>
      <Typography variant="h4" sx={{ mt: 0.5 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 620 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
