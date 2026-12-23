// Colours of the beads in the Insulin Insights logo.
const BEADS = ['#2FB8DE', '#F04FA8', '#5CC451', '#FFBE3D', '#FF7A45', '#9B82EE'] as const;

export const beadStyle = (i: number) => `--bead: ${BEADS[i % BEADS.length]}`;
