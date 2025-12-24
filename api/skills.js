export default function handler(req, res) {
  res.status(200).json([
    {
        title: 'Core Frontend',
        skill: [
            'Vue3',
            'Nuxt3',
            'JavaScript',
            'TypeScript',
        ]
    },
    {
        title: 'UI / Styling',
        skill: [
            'Sass / Scss',
            'Tailwind CSS',
            'UnoCSS',
        ]
    },
    {
        title: 'Architecture',
        skill: [
            'Pinia',
            'Composables',
            'Multi-tenant',
            'Refactor',
        ]
    },
    {
        title: 'Interaction',
        skill: [
            'GSAP',
            'ScrollTrigger',
            'SplitText',
        ]
    },
  ]);
}