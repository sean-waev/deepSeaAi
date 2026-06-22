"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import MenuIcon from "@mui/icons-material/Menu";
import WavesIcon from "@mui/icons-material/Waves";
import Typography from "@mui/material/Typography";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "About", href: "/about" },
];

function Logo() {
  return (
    <Stack
      component={Link}
      href="/"
      direction="row"
      spacing={1}
      alignItems="center"
      sx={{ textDecoration: "none", color: "inherit" }}
    >
      <WavesIcon sx={{ color: "secondary.main", fontSize: 30 }} />
      <Typography
        variant="h6"
        sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}
      >
        deepsea
        <Box component="span" sx={{ color: "secondary.main" }}>
          .ai
        </Box>
      </Typography>
    </Stack>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="default"
      sx={{
        bgcolor: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Logo />
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {NAV_LINKS.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                color={isActive(link.href) ? "secondary" : "inherit"}
                sx={{ fontWeight: isActive(link.href) ? 700 : 500 }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>
          <Button
            component={Link}
            href="/jobs"
            variant="contained"
            color="secondary"
            sx={{ display: { xs: "none", md: "inline-flex" } }}
          >
            Browse Jobs
          </Button>
          <IconButton
            edge="end"
            onClick={() => setOpen(true)}
            sx={{ display: { xs: "inline-flex", md: "none" } }}
            aria-label="open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260 }} role="presentation">
          <Box sx={{ p: 2 }}>
            <Logo />
          </Box>
          <List>
            {NAV_LINKS.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={link.href}
                  selected={isActive(link.href)}
                  onClick={() => setOpen(false)}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem sx={{ mt: 1 }}>
              <Button
                component={Link}
                href="/jobs"
                variant="contained"
                color="secondary"
                fullWidth
                onClick={() => setOpen(false)}
              >
                Browse Jobs
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
