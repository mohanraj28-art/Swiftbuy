import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding products...');

  // Create a default seller user if it doesn't exist
  const seller = await prisma.user.upsert({
    where: { email: 'seller@swiftbuy.com' },
    update: {},
    create: {
      clerkId: 'system_seller_1',
      email: 'seller@swiftbuy.com',
      name: 'System Seller',
      role: 'seller',
    },
  });

  const products = [
    // Clothing
    {
      title: 'Classic White T-Shirt',
      description: 'Premium organic cotton t-shirt for everyday comfort. Breathable and durable.',
      price: 24.99,
      stock: 100,
      imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Slim Fit Denim Jeans',
      description: 'Stylish slim fit jeans with a touch of stretch for perfect comfort.',
      price: 59.99,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Premium Leather Jacket',
      description: 'Handcrafted genuine leather jacket. Timeless style and superior quality.',
      price: 199.50,
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Summer Floral Dress',
      description: 'Light and airy floral dress, perfect for summer outings and beach days.',
      price: 45.00,
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Electronics
    {
      title: 'Noise Cancelling Headphones',
      description: 'Professional grade wireless headphones with active noise cancellation.',
      price: 299.99,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Smart Watch Pro',
      description: 'Stay connected with health tracking, notifications, and more.',
      price: 199.99,
      stock: 45,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Wireless Gaming Mouse',
      description: 'Ultra-responsive gaming mouse with customizable RGB lighting and 25K DPI.',
      price: 79.99,
      stock: 60,
      imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Mechanical Keyboard RGB',
      description: 'Tactile mechanical keyboard with hot-swappable switches and vibrant RGB.',
      price: 129.00,
      stock: 35,
      imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Home & Kitchen
    {
      title: 'Professional Blender',
      description: 'High-speed blender perfect for smoothies, soups, and more.',
      price: 129.99,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Modern Coffee Maker',
      description: 'Programmable coffee maker for the perfect morning brew.',
      price: 89.99,
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Air Fryer Max',
      description: 'Healthy cooking with little to no oil. 5.5L capacity and digital touch screen.',
      price: 149.99,
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Ceramic Cookware Set',
      description: 'Non-stick ceramic coated pans and pots. PFOA & PTFE free.',
      price: 179.00,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Beauty & Personal Care
    {
      title: 'Organic Face Serum',
      description: 'Revitalizing serum with natural ingredients for glowing skin.',
      price: 34.50,
      stock: 60,
      imageUrl: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Hydrating Moisturizer',
      description: 'Daily moisturizer for all skin types. Keeps skin soft and hydrated.',
      price: 22.00,
      stock: 80,
      imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Luxury Perfume Gold',
      description: 'Elegant fragrance with notes of jasmine, vanilla, and sandalwood.',
      price: 85.00,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Hair Dryer Pro',
      description: 'Ionic technology for faster drying and less frizz. Multiple heat settings.',
      price: 59.99,
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Toys & Kids
    {
      title: 'Educational Building Blocks',
      description: 'Spark creativity with this 100-piece building block set.',
      price: 39.99,
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Remote Control Car',
      description: 'High-speed RC car with rechargeable battery and durable design.',
      price: 49.99,
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Plush Teddy Bear',
      description: 'Soft and cuddly giant teddy bear. Perfect gift for all ages.',
      price: 29.99,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Drawing Tablet for Kids',
      description: 'LCD writing tablet for mess-free drawing and learning.',
      price: 19.50,
      stock: 70,
      imageUrl: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Sports & Fitness
    {
      title: 'Yoga Mat Premium',
      description: 'Non-slip extra thick yoga mat for better cushioning.',
      price: 29.99,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Adjustable Dumbbell Set',
      description: 'Space-saving dumbbells with adjustable weight levels.',
      price: 159.99,
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Resistance Bands Set',
      description: 'Set of 5 bands with different resistance levels for full body workout.',
      price: 24.99,
      stock: 100,
      imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Digital Jump Rope',
      description: 'Jump rope with built-in counter and calorie tracker.',
      price: 18.00,
      stock: 85,
      imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    // Automotive
    {
      title: 'Dashboard Camera 4K',
      description: 'Ultra HD dash cam with night vision and wide-angle lens.',
      price: 119.99,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Portable Car Vacuum',
      description: 'Powerful handheld vacuum for keeping your car interior spotless.',
      price: 45.00,
      stock: 35,
      imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Car Seat Covers',
      description: 'Premium leatherette seat covers. Universal fit and waterproof.',
      price: 89.99,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
    {
      title: 'Tire Inflator Portable',
      description: 'Compact air compressor with digital pressure gauge and LED light.',
      price: 55.00,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
      sellerId: seller.id,
    },
  ];

  // Clear existing products to ensure we only have the new categorized ones
  console.log('Clearing existing products...');
  await prisma.product.deleteMany({});

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
