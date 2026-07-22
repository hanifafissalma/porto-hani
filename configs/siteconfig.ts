export interface SiteConfig {
    title: string
    siteName: string
    description: string
    url: string | undefined
    type:
      | 'article'
      | 'book'
      | 'music.song'
      | 'music.album'
      | 'music.playlist'
      | 'music.radio_station'
      | 'profile'
      | 'website'
      | 'video.tv_show'
      | 'video.other'
      | 'video.movie'
      | 'video.episode'
    robots: string
    image: string
    keywords: string
    author: string
  }
  
  type Favicons = {
    rel: string
    href: string
    sizes?: string
    type?: string
  }

  const keywords = `
    Hanifa Fissalma, Hanifa Fissalma Frontend Engineer, Hanifa Fissalma Portfolio, Frontend Developer Indonesia, 
    Frontend Engineer Indonesia, React Developer, ReactJS Developer, Next.js Developer, TypeScript Developer, 
    JavaScript Developer, UI Engineer, Web Developer Indonesia, Software Engineer Indonesia, Frontend Architect, 
    React Expert, Tailwind CSS Developer, Redux Toolkit, React Query, Electron.js Developer, Laravel Developer, 
    Component Library, Design System, Storybook, Web Application Developer, Education Technology, Logistics Platform, 
    Government Digital Services, National Scale Application, Portfolio Website
  `
  export const siteConfig: SiteConfig = {
    title: 'Hanifa Fissalma | Frontend Engineer | React • Next.js • TypeScript',
    siteName: 'hanifafissalma.com',
    description: 'Frontend engineer specializing in national-scale web applications — building education finance platforms serving over 1 million++ users, as well as integrating government services and logistics systems.',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    type: 'website',
    robots: 'follow, index',
    image: `${process.env.NEXT_PUBLIC_BASE_URL}/logo.png`,
    keywords: keywords,
    author: 'Hanifa Fissalma',
  }
  
  export const favicons: Array<Favicons> = [
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: './logo_180.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '192x192',
      href: './logo_192.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: './logo_32.png',
    },
  ]
  