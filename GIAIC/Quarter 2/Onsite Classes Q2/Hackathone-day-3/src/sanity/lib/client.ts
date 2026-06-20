import { createClient } from '@sanity/client';

const client = createClient({
  projectId: "9p035eji",
  dataset: "production",
  apiVersion: '2021-03-25',
  token:'skwJ8UqzZb2SKX6b57MIFHhwOegrcLVKUTS0EYe7nrjo1hXU07LLdpMeiGQov9ys5p990eUnTd4j2b08pJQ9RTYTjTC2u5NzOSSdf1DnshaGPr51sVQ8qzp9DxfnbLcOdrvvkpIbIfaOfeNUptMGmjczqaq3FQ11DFKTvQjxNEexLEbkFUnp',
  useCdn: false, // Set to false if statically generating pages, using ISR or tag-based revalidation
})

export default client;