export const PROCESS_STEPS = [
  {
    id: 'decontamination',
    number: '01',
    title: 'Decontamination',
    description:
      'Foam bath, pH-neutral hand wash, and chemical iron fallout removal.',
    telemetry: 'pH-Neutral · Iron Decon',
  },
  {
    id: 'clay-inspection',
    number: '02',
    title: 'Clay & Inspection',
    description:
      'Mechanical clay bar treatment and paint-depth gauge readings under inspection lighting.',
    telemetry: 'Micron Gauge · 5000K CRI',
  },
  {
    id: 'machine-correction',
    number: '03',
    title: 'Machine Correction',
    description:
      'Multi-stage machine polishing to level swirls, haze, and micro-scratches.',
    telemetry: '2-Stage · 95% Defect Cut',
  },
  {
    id: 'ceramic-lock',
    number: '04',
    title: 'Ceramic Lock',
    description:
      'Panel wipe and hand-applied SiO2 glass coating cured inside a climate-controlled bay.',
    telemetry: '9H SiO2 · 48-Hr Bay Cure',
  },
]
