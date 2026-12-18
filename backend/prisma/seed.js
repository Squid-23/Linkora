import "dotenv/config";
import { prisma } from "../src/config/prisma.js";

const products = [
  {
    id: 1,
    name: "Router (Hitam)",
    category: "Router",
    price: 385000,
    stock: 12,
    description: "Koneksi stabil untuk rumah dan kebutuhan usaha.",
    image: "./assets/images/router.jpg",
  },
  {
    id: 2,
    name: "Switch Gigabit 8 Port",
    category: "Switch",
    price: 275000,
    stock: 8,
    description: "Hubungkan beberapa perangkat dalam satu jaringan.",
    image: "./assets/images/switch.jpg",
  },
  {
    id: 3,
    name: "Access Point WiFi (Hitam)",
    category: "Access Point",
    price: 420000,
    stock: 5,
    description: "Perluas jangkauan jaringan nirkabel.",
    image: "./assets/images/access point.jpg",
  },
  {
    id: 4,
    name: "Kabel LAN Cat6 Putih",
    category: "Kabel LAN",
    price: 95000,
    stock: 20,
    description: "Kabel jaringan untuk koneksi yang stabil.",
    image: "./assets/images/kabel LAN.jpg",
  },
  {
    id: 5,
    name: "Konektor RJ45",
    category: "Konektor",
    price: 25000,
    stock: 0,
    description: "Konektor untuk pemasangan kabel LAN.",
    image: "./assets/images/konektor rj45.jpg",
  },
  {
    id: 6,
    name: "Tang Crimping",
    category: "Alat Jaringan",
    price: 78000,
    stock: 9,
    description: "Alat bantu pemasangan konektor kabel jaringan.",
    image: "./assets/images/tang crimping.jpg",
  },
  {
    id: 7,
    name: "Router (Putih)",
    category: "Router",
    price: 195000,
    stock: 7,
    description: "Pilihan praktis untuk jaringan rumahan.",
    image: "./assets/images/router 2.jpg",
  },
  {
    id: 8,
    name: "Switch 5 Port",
    category: "Switch",
    price: 145000,
    stock: 0,
    description: "Perangkat ringkas untuk jaringan skala kecil.",
    image: "./assets/images/switch 2.jpg",
  },
  {
    id: 9,
    name: "Access Point Wifi (Putih)",
    category: "Access Point",
    price: 350000,
    stock: 6,
    description: "Perangkat akses jaringan WiFi dengan antena eksternal.",
    image: "./assets/images/access point 2.jpg",
  },
  {
    id: 10,
    name: "Kabel Ethernet RJ45",
    category: "Kabel LAN",
    price: 45000,
    stock: 15,
    description: "Kabel Ethernet untuk menghubungkan perangkat jaringan.",
    image: "./assets/images/kabel ethernet.jpg",
  },
  {
    id: 11,
    name: "Kabel LAN Cat6 Biru",
    category: "Kabel LAN",
    price: 110000,
    stock: 18,
    description: "Kabel LAN berwarna biru untuk kebutuhan instalasi jaringan.",
    image: "./assets/images/kabel LAN 2.jpg",
  },
];

try {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: product,
      create: product,
    });
  }

  console.log(`Berhasil memasukkan ${products.length} produk Linkora.`);

  const total = await prisma.product.count();
  console.log("Total produk di database:", total);
} catch (error) {
  console.error("Gagal memasukkan produk:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
