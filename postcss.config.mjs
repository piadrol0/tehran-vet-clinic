// Class names are looked up in src only. Tailwind would otherwise read every file of the project, the examples in
// .claude/skills included, and add their classes to the site's styles.
export default { plugins: { '@tailwindcss/postcss': { base: `${process.cwd()}/src` } } };
