export const site = {
  name: 'Fibre Tech Roofing',
  shortName: 'FTR',
  phone: '07398 937467',
  email: 'enquiries@fibretechroofing.co.uk',
  formspreeEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ||
    'https://formspree.io/f/xqpbqzlp',
  serviceArea: 'Serving homes and businesses across the region',
}
