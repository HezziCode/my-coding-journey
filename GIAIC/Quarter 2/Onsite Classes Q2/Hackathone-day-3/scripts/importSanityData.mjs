import { createClient } from '@sanity/client';
import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create Sanity client
const client = createClient({
  projectId: "9p035eji",
  dataset: 'production',
  token: "skwJ8UqzZb2SKX6b57MIFHhwOegrcLVKUTS0EYe7nrjo1hXU07LLdpMeiGQov9ys5p990eUnTd4j2b08pJQ9RTYTjTC2u5NzOSSdf1DnshaGPr51sVQ8qzp9DxfnbLcOdrvvkpIbIfaOfeNUptMGmjczqaq3FQ11DFKTvQjxNEexLEbkFUnp",
  useCdn: false,
});

async function uploadImageToSanity(imageUrl) {
  try {
    console.log(`Uploading image: ${imageUrl}`);
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(response.data);
    const asset = await client.assets.upload('image', buffer, {
      filename: imageUrl.split('/').pop()
    });
    console.log(`Image uploaded successfully: ${asset._id}`);
    return asset._id;
  } catch (error) {
    console.error('Failed to upload image:', imageUrl, error);
    return null;
  }
}

async function importData() {
  try {
    console.log('Fetching products from API...');
    const response = await axios.get('https://template-0-beta.vercel.app/api/product');
    const products = response.data;
    console.log(`Fetched ${products.length} products`);
    for (const product of products) {
      console.log(`Processing product: ${product.name}`);
      let imageRef = null;
      if (product.imagePath) {
        imageRef = await uploadImageToSanity(product.imagePath);
      }
      const sanityProduct = {
        _type: 'product',
        id: product.id,
        name: product.name,
        imagePath: product.imagePath,
        price: parseFloat(product.price),
        description: product.description,
        discountPercentage: product.discountPercentage,
        isFeaturedProduct: product.isFeaturedProduct,
        stockLevel: product.stockLevel,
        category: product.category,
      };
      console.log('Uploading product to Sanity:', sanityProduct.name);
      const result = await client.create(sanityProduct);
      console.log(`Product uploaded successfully: ${result._id}`);
    }
    console.log('Data import completed successfully!');
  } catch (error) {
    console.error('Error importing data:', error);
  }
}

importData();

