export const SITE_CONFIG = {
  authorName: 'Paweł Prusko',
  publicationName: 'Agentic Field Notes',
  contactEmail: 'pruskopawel@gmail.com',
  portfolioUrl: 'https://pawel-prusko-ux-ax-designer-portfol-gamma.vercel.app/',
  linkedinUrl: 'https://www.linkedin.com/in/pawelprusko/',
  archivePreviewCount: 3,
  archivePageSize: 7,
  /**
   * Optional Formspree / Web3Forms / custom backend endpoint.
   * Leave empty ('') to use the graceful pre-filled mailto: fallback.
   * Example (Formspree): 'https://formspree.io/f/your-form-id'
   * Example (Web3Forms): 'https://api.web3forms.com/submit'
   */
  contactEndpoint: '',
} as const;
