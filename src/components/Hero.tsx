'use client';
import { Container, Typography, Box, Stack, Link } from '@mui/material';
import { ArrowDownRight, Github, Linkedin, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { accent } from '@/theme';

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/primofin',
    icon: <Github size={16} />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vynguyenfin/',
    icon: <Linkedin size={16} />,
  },
  { label: 'Résumé', href: '/resume', icon: <FileText size={16} /> },
];

const linkSx = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.75,
  color: 'text.secondary',
  textDecoration: 'none',
  fontWeight: 500,
  borderBottom: '1px solid rgba(255,255,255,0.15)',
  pb: 0.25,
  transition: 'color .2s, border-color .2s',
  '&:hover': { color: 'text.primary', borderColor: accent.cyan },
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <Container maxWidth='md' id='home' sx={{ pt: { xs: 14, md: 10 } }}>
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        sx={{
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Typography
          sx={{ mb: 2, color: accent.cyan, fontFamily: 'monospace' }}
        >
          Hi, my name is
        </Typography>

        <Typography
          variant='h1'
          sx={{
            fontSize: { xs: '3rem', md: '4.5rem' },
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          Vy Nguyen.
        </Typography>
        <Typography
          variant='h1'
          sx={{
            mb: 4,
            fontSize: { xs: '2rem', md: '3rem' },
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: 'text.secondary',
          }}
        >
          I engineer products with AI.
        </Typography>

        <Typography
          sx={{
            mb: 2,
            fontSize: '1.15rem',
            color: 'text.secondary',
            lineHeight: 1.7,
            maxWidth: 600,
          }}
        >
          I&apos;m a software engineer with 5+ years of experience in
          TypeScript and React, across frontend and full-stack. I pair with
          AI agents like Claude Code and GitHub Copilot to design, build and
          ship faster, and I care about design systems and interfaces that are
          pleasant to use.
        </Typography>
        <Typography
          sx={{
            mb: 5,
            fontSize: '0.95rem',
            color: 'text.secondary',
            fontFamily: 'monospace',
            opacity: 0.8,
          }}
        >
          TypeScript · React · Next.js · Lit · Node.js · GraphQL · PostgreSQL ·
          AWS
        </Typography>

        <Stack
          direction='row'
          spacing={3}
          flexWrap='wrap'
          useFlexGap
          alignItems='center'
        >
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel='noopener noreferrer'
              sx={linkSx}
            >
              {l.icon}
              {l.label}
            </Link>
          ))}
          <Link
            component='button'
            onClick={() => scrollTo('featured-projects')}
            sx={{ ...linkSx, background: 'none', border: 0, cursor: 'pointer', font: 'inherit', borderBottom: '1px solid rgba(255,255,255,0.15)' }}
          >
            See my work
            <ArrowDownRight size={16} />
          </Link>
        </Stack>
      </Box>
    </Container>
  );
}
