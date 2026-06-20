export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-18'

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'default_dataset',
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET'
)

export const projectId = assertValue(
  "9p035eji",
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID'
)

export const token = assertValue(
 "skwJ8UqzZb2SKX6b57MIFHhwOegrcLVKUTS0EYe7nrjo1hXU07LLdpMeiGQov9ys5p990eUnTd4j2b08pJQ9RTYTjTC2u5NzOSSdf1DnshaGPr51sVQ8qzp9DxfnbLcOdrvvkpIbIfaOfeNUptMGmjczqaq3FQ11DFKTvQjxNEexLEbkFUnp",
    'Missing environment variable: SANITY_API_TOKEN'
  )
  
function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }

  return v
}
