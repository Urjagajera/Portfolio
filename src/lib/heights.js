// Fixed heights (design px) of the lower desktop sections, kept apart from the sections themselves so the page can
// reserve the space before their code has loaded.
// Front page: nearly a full screen, so the desk below just peeks in
export const heroHeight = (vh) => Math.min(1000, Math.max(800, vh * 0.95));
// What I do: one full screen (belief + three words), then the work folders
export const beliefHeight = (vh) => Math.max(850, vh);
export const programsHeight = (vh) => beliefHeight(vh) + 3620;
export const ABOUT_HEIGHT = 1440;
export const CONTACT_HEIGHT = 880;
