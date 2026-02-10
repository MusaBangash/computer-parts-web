import mongoose from 'mongoose';
import { Product } from './models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const seedProducts = [
  {
    name: 'Intel Core i9-13900K',
    category: 'CPU',
    description: 'High-performance desktop processor with 24 cores',
    price: 589.99,
    stock: 25,
    specifications: {
      'Cores': '24',
      'Threads': '32',
      'Base Clock': '3.0 GHz',
      'Boost Clock': '5.8 GHz',
      'TDP': '125W',
    },
    rating: 4.8,
    reviews: 342,
  },
  {
    name: 'AMD Ryzen 9 7950X',
    category: 'CPU',
    description: 'Premium 16-core processor with DDR5 support',
    price: 549.99,
    stock: 18,
    specifications: {
      'Cores': '16',
      'Threads': '32',
      'Base Clock': '4.5 GHz',
      'Boost Clock': '5.7 GHz',
      'TDP': '105W',
    },
    rating: 4.7,
    reviews: 298,
  },
  {
    name: 'NVIDIA RTX 4090',
    category: 'GPU',
    description: 'Flagship gaming GPU with 24GB GDDR6X',
    price: 1599.99,
    stock: 12,
    specifications: {
      'VRAM': '24GB GDDR6X',
      'Memory Bus': '384-bit',
      'Boost Clock': '2.505 GHz',
      'Power Consumption': '450W',
    },
    rating: 4.9,
    reviews: 567,
  },
  {
    name: 'AMD Radeon RX 7900 XTX',
    category: 'GPU',
    description: 'High-end 24GB GDDR6 gaming graphics card',
    price: 799.99,
    stock: 15,
    specifications: {
      'VRAM': '24GB GDDR6',
      'Memory Bus': '384-bit',
      'Boost Clock': '2.500 GHz',
      'Power Consumption': '420W',
    },
    rating: 4.6,
    reviews: 234,
  },
  {
    name: 'Corsair Vengeance RGB Pro 64GB',
    category: 'RAM',
    description: '64GB DDR5 memory kit with RGB lighting',
    price: 299.99,
    stock: 40,
    specifications: {
      'Capacity': '64GB (2x32GB)',
      'Speed': '5600MHz',
      'Type': 'DDR5',
      'CAS Latency': '36',
    },
    rating: 4.7,
    reviews: 189,
  },
  {
    name: 'Kingston Fury Beast 32GB',
    category: 'RAM',
    description: '32GB DDR5 high-performance memory',
    price: 129.99,
    stock: 55,
    specifications: {
      'Capacity': '32GB (2x16GB)',
      'Speed': '5200MHz',
      'Type': 'DDR5',
      'CAS Latency': '36',
    },
    rating: 4.5,
    reviews: 156,
  },
  {
    name: 'Samsung 990 Pro 4TB',
    category: 'SSD',
    description: 'Ultra-fast NVMe SSD with PCIe 4.0',
    price: 349.99,
    stock: 32,
    specifications: {
      'Capacity': '4TB',
      'Interface': 'NVMe PCIe 4.0',
      'Speed': 'Up to 7,100MB/s',
      'Type': 'TLC',
    },
    rating: 4.8,
    reviews: 412,
  },
  {
    name: 'WD Black SN850X 2TB',
    category: 'SSD',
    description: '2TB fastest NVMe drive for gaming',
    price: 149.99,
    stock: 48,
    specifications: {
      'Capacity': '2TB',
      'Interface': 'NVMe PCIe 4.0',
      'Speed': 'Up to 7,100MB/s',
      'Type': 'TLC',
    },
    rating: 4.7,
    reviews: 389,
  },
  {
    name: 'Seagate Barracuda 4TB',
    category: 'HDD',
    description: '4TB reliable mechanical storage drive',
    price: 79.99,
    stock: 50,
    specifications: {
      'Capacity': '4TB',
      'RPM': '5,400',
      'Cache': '256MB',
      'Speed': 'Up to 272MB/s',
    },
    rating: 4.4,
    reviews: 267,
  },
  {
    name: 'Corsair RM1000x',
    category: 'PSU',
    description: '1000W 80+ Gold Modular Power Supply',
    price: 169.99,
    stock: 22,
    specifications: {
      'Power': '1000W',
      'Efficiency': '80+ Gold',
      'Modular': 'Full',
      'Protection': 'OCP, OVP, UVP',
    },
    rating: 4.7,
    reviews: 290,
  },
  {
    name: 'ASUS ROG Strix Z790-E',
    category: 'Motherboard',
    description: 'Premium Z790 motherboard with WiFi 6E',
    price: 359.99,
    stock: 18,
    specifications: {
      'Socket': 'LGA1700',
      'Chipset': 'Z790',
      'Form Factor': 'ATX',
      'Memory Support': 'DDR5',
    },
    rating: 4.6,
    reviews: 178,
  },
  {
    name: 'Noctua NH-D15',
    category: 'Cooler',
    description: 'Premium dual-tower CPU cooler',
    price: 99.99,
    stock: 35,
    specifications: {
      'Type': 'Air',
      'TDP': 'Up to 250W',
      'Socket': 'LGA1700/1200/115x/AMD',
      'Noise': 'Ultra-quiet',
    },
    rating: 4.9,
    reviews: 456,
  },
  {
    name: 'Lian Li O11 Dynamic',
    category: 'Case',
    description: 'Tempered glass gaming case with excellent airflow',
    price: 139.99,
    stock: 28,
    specifications: {
      'Motherboard': 'ATX/Micro-ATX/ITX',
      'GPU Length': 'Up to 450mm',
      'Fans': 'Up to 8',
      'Material': 'Tempered Glass',
    },
    rating: 4.8,
    reviews: 523,
  },
  {
    name: 'ASUS ProArt PA248QV',
    category: 'Monitor',
    description: '24-inch professional monitor with 99% sRGB',
    price: 249.99,
    stock: 14,
    specifications: {
      'Size': '24 inch',
      'Resolution': '1920x1200',
      'Panel': 'IPS',
      'Color Accuracy': '99% sRGB',
    },
    rating: 4.7,
    reviews: 145,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/computer-parts');
    console.log('MongoDB connected');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(seedProducts);
    console.log('Seed data inserted successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
