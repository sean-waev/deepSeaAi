import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import MuiLink from "@mui/material/Link";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import WavesIcon from "@mui/icons-material/Waves";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <InstagramIcon />,
  },
  { label: "YouTube", href: "https://youtube.com", icon: <YouTubeIcon /> },
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon /> },
];

const FOOTER_LINKS: { heading: string; links: { label: string; href: string }[] }[] =
  [
    {
      heading: "Explore",
      links: [
        { label: "Browse Jobs", href: "/jobs" },
        { label: "About Us", href: "/about" },
      ],
    },
    {
      heading: "Candidates",
      links: [
        { label: "Create Profile", href: "/jobs" },
        { label: "Job Alerts", href: "/jobs" },
        { label: "Career Resources", href: "/about" },
      ],
    },
    {
      heading: "Employers",
      links: [
        { label: "Post a Job", href: "/jobs" },
        { label: "Pricing", href: "/about" },
        { label: "Contact Sales", href: "/about" },
      ],
    },
  ];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "primary.main", color: "primary.contrastText", mt: 8 }}
    >
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
              <WavesIcon sx={{ color: "secondary.main", fontSize: 30 }} />
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                deepsea
                <Box component="span" sx={{ color: "secondary.main" }}>
                  .ai
                </Box>
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ opacity: 0.8, maxWidth: 320 }}>
              The consulting job board that goes deeper — connecting top talent
              with the firms shaping the future.
            </Typography>
            <Stack direction="row" spacing={1} mt={2}>
              {SOCIALS.map((s) => (
                <IconButton
                  key={s.label}
                  component={MuiLink}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  sx={{
                    color: "primary.contrastText",
                    bgcolor: "rgba(255,255,255,0.08)",
                    "&:hover": { bgcolor: "secondary.main" },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {FOOTER_LINKS.map((col) => (
            <Grid item xs={6} sm={4} md={2.66} key={col.heading}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, mb: 1.5, color: "secondary.light" }}
              >
                {col.heading}
              </Typography>
              <Stack spacing={1}>
                {col.links.map((link) => (
                  <MuiLink
                    key={link.label}
                    component={Link}
                    href={link.href}
                    underline="none"
                    sx={{
                      color: "primary.contrastText",
                      opacity: 0.8,
                      fontSize: 14,
                      "&:hover": { opacity: 1, color: "secondary.light" },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.12)" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} deepsea.ai — Template demo. All rights
            reserved.
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            Built with Next.js &amp; Material UI
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
