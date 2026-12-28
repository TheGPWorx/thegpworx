export type SocialName = 'email' | 'github' | 'linkedin' | 'facebook' | 'instagram' | 'x' | 'youtube';

export const profile = {
  name: 'Gerard Paul Labitad',
  firstName: 'Gerard',
  role: 'Senior Web Developer',
  brand: 'TheGPWorx',
  tagline: ['Gunpla', 'Games', 'More'],
  intro:
    "I'm a web developer from Batangas, Philippines, and I've been building things for the web since 2012. " +
    'I spent almost 11 of those years on one marketing platform, going from junior developer to team lead. ' +
    "These days I make mobile apps and browser tools, and off the clock I'm probably building a Gunpla kit or stuck on a video game boss.",
  // Shown in the Skills grid, in this order. Names must match keys in data/tech.ts to get a logo.
  skills: ['PHP', 'Laravel', 'HTML', 'JavaScript', 'Angular', 'MySQL', 'CSS', 'Tailwind CSS', 'Photoshop', 'Procreate', 'Git', 'Android', 'React Native', 'React'],
  contactBlurb:
    "Have a project in mind or just want to say hello? I'm always open to new ideas, opportunities and collaborations.",
  email: 'gerardpaul.labitad19@gmail.com',
  socials: [
    { name: 'github', label: 'GitHub', url: 'https://github.com/TheGPWorx' },
    { name: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/thegpworx/' },
    { name: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/thegpworx' },
    { name: 'instagram', label: 'Instagram', url: 'https://instagram.com/theGPWorx' },
    { name: 'x', label: 'X', url: 'https://x.com/theGPWorx' },
    { name: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@TheGPWorx' },
  ] as { name: SocialName; label: string; url: string }[],
};
