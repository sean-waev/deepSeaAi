import * as React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: "center" }}>
      <Typography variant="h1" sx={{ fontSize: "5rem", color: "secondary.main" }}>
        404
      </Typography>
      <Typography variant="h5" gutterBottom>
        Lost at sea
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        We couldn&apos;t find the page you were looking for. Let&apos;s get you
        back to dry land.
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center">
        <Button component={Link} href="/" variant="contained" color="secondary">
          Go home
        </Button>
        <Button component={Link} href="/jobs" variant="outlined">
          Browse jobs
        </Button>
      </Stack>
      <Box sx={{ mt: 6, fontSize: 64 }}>🌊</Box>
    </Container>
  );
}
