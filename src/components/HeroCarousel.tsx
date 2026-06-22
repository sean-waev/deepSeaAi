"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import type { CarouselSlide } from "@/data/carousel";

interface HeroCarouselProps {
  slides: CarouselSlide[];
  children?: React.ReactNode;
}

export default function HeroCarousel({ slides, children }: HeroCarouselProps) {
  const [active, setActive] = React.useState(0);
  const count = slides.length;

  const goTo = React.useCallback(
    (next: number) => setActive((next + count) % count),
    [count]
  );

  React.useEffect(() => {
    const timer = setInterval(() => goTo(active + 1), 6000);
    return () => clearInterval(timer);
  }, [active, goTo]);

  return (
    <Box
      sx={{
        position: "relative",
        height: { xs: 520, md: 560 },
        overflow: "hidden",
        color: "#fff",
      }}
    >
      {slides.map((slide, i) => (
        <Box
          key={slide.id}
          sx={{
            position: "absolute",
            inset: 0,
            opacity: i === active ? 1 : 0,
            transition: "opacity 900ms ease-in-out",
            backgroundImage: `linear-gradient(180deg, rgba(5,24,43,0.55) 0%, rgba(5,24,43,0.82) 100%), url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          pb: 8,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "2.1rem", md: "3.3rem" },
            maxWidth: 880,
            mb: 2,
            textShadow: "0 2px 18px rgba(0,0,0,0.35)",
          }}
        >
          {slides[active].headline}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 400,
            maxWidth: 640,
            mb: 4,
            opacity: 0.95,
            textShadow: "0 2px 14px rgba(0,0,0,0.35)",
          }}
        >
          {slides[active].subtext}
        </Typography>

        {children}

        <Stack
          direction="row"
          spacing={1}
          sx={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)" }}
        >
          {slides.map((slide, i) => (
            <Box
              key={slide.id}
              onClick={() => goTo(i)}
              role="button"
              aria-label={`Go to slide ${i + 1}`}
              sx={{
                width: i === active ? 28 : 10,
                height: 10,
                borderRadius: 999,
                bgcolor: i === active ? "secondary.main" : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                transition: "all 300ms ease",
              }}
            />
          ))}
        </Stack>
      </Container>

      <IconButton
        onClick={() => goTo(active - 1)}
        aria-label="previous slide"
        sx={{
          position: "absolute",
          top: "50%",
          left: { xs: 8, md: 24 },
          transform: "translateY(-50%)",
          color: "#fff",
          bgcolor: "rgba(0,0,0,0.25)",
          "&:hover": { bgcolor: "rgba(0,0,0,0.45)" },
          display: { xs: "none", sm: "inline-flex" },
        }}
      >
        <ChevronLeftIcon />
      </IconButton>
      <IconButton
        onClick={() => goTo(active + 1)}
        aria-label="next slide"
        sx={{
          position: "absolute",
          top: "50%",
          right: { xs: 8, md: 24 },
          transform: "translateY(-50%)",
          color: "#fff",
          bgcolor: "rgba(0,0,0,0.25)",
          "&:hover": { bgcolor: "rgba(0,0,0,0.45)" },
          display: { xs: "none", sm: "inline-flex" },
        }}
      >
        <ChevronRightIcon />
      </IconButton>
    </Box>
  );
}
