// Single source of truth for the one-pager's project and writing lists.
// Update here rather than in index.html — the essay list also drives the
// reader's routing (see reader.js).

export const PROJECTS = [
  {
    title: 'Enchiridion',
    meta: 'ongoing — since 2026',
    body: `An open Great Books curriculum for STEM: ~280 primary texts from
      Ancient Greece to the present, arranged into a chronological sequence
      and surrounded by reading guides, DIY lab supplements, and exercise
      sets. Includes a five-stage OCR/LaTeX processing pipeline that turns
      scans and PDFs into reader-ready markdown, and an MCP server that lets
      a language model read the corpus directly — quoting the actual
      edition rather than reconstructing it from memory. Free, open source,
      MIT licensed.`,
    links: [
      { label: 'Live site', href: 'https://enchiridion.education' },
      { label: 'Source', href: 'https://github.com/hungryrobot1/Enchiridion' },
    ],
  },
  {
    title: 'MCP-PIF',
    meta: 'hobby / systems',
    body: `A JSON-native lambda calculus runtime with metacircular
      evaluation, written in Haskell and exposed as an MCP server — lets a
      language model define and evolve its own tools at runtime through
      quote/eval/code_of primitives, with fuel-bounded, pure execution.
      Homoiconic but constrained: tool creation and tool execution are kept
      on opposite sides of a deliberate "event horizon."`,
    links: [{ label: 'Source', href: 'https://github.com/hungryrobot1/MCP-PIF' }],
  },
];

export const ESSAYS = [
  {
    slug: 'imagining-civilization-of-love',
    title: 'Imagining a Civilization of Love',
    meta: '2026',
    dek: 'A reading of a 2026 papal encyclical on AI against the lineage of Catholic social teaching, and why neither politics nor revolution can convert the heart a technocratic age wounds.',
    file: 'imagining-civilization-of-love.md',
  },
  {
    slug: 'memetic-time-machine',
    title: 'Memetic Time Machine',
    meta: '2026',
    dek: 'From molecular phylogenetics to a hypothetical rigorous science of memetics — Rousseau, the Library of Alexandria, and GPT-4o as the first model to exert selection pressure on its own survival. Comes with series of reproducible interpretability experiments in Colab Notebook.',
    file: 'memetic-time-machine.md',
  },
];
