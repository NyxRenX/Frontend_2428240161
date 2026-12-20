
require("dotenv").config();

const mongoose = require("mongoose");
const Brand = require("./models/Brand");
const Motorcycle = require("./models/Motorcycle");

// FOTO PRODUK HONDA VARIO 160
const varioImage =
  "https://www.hondampm.com/wp-content/uploads/2023/09/varian-vario-160-evo-matte-white.png";

const catalog = [
  {
    brand: "Honda",
    negara: "Jepang",
    model: "Honda Beat Deluxe",
    harga: 18900000,
    cc: 110,
    transmisi: "Automatic",
    gambar: "https://hondaistimewa.id/storage/product/color-variant/1626368400/caVpGcGMNFOAete3IoZbgYEAd79GdptSiIZgsQTP.png"
  },
  {
    brand: "Honda",
    negara: "Jepang",
    model: "Honda Vario 160",
    harga: 27500000,
    cc: 160,
    transmisi: "Automatic",
    gambar: varioImage
  },
  {
    brand: "Honda",
    negara: "Jepang",
    model: "Honda PCX 160",
    harga: 32700000,
    cc: 160,
    transmisi: "Automatic",
    gambar: "https://www.hondacengkareng.com/wp-content/uploads/2018/11/Honda-PCX-160-Phenomenal-White-ABS.png"
  },
  {
    brand: "Honda",
    negara: "Jepang",
    model: "Honda CBR150R",
    harga: 37600000,
    cc: 150,
    transmisi: "Manual",
    gambar: "https://www.hondanatatasik.com/images/products/251219112808_176611870141861.jpg"
  },
  {
    brand: "Yamaha",
    negara: "Jepang",
    model: "Yamaha NMAX 155",
    harga: 32500000,
    cc: 155,
    transmisi: "Automatic",
    gambar: "https://www.kaltimkita.com/po-content/uploads/xmax_%283%29.jpg"
  },
  {
    brand: "Yamaha",
    negara: "Jepang",
    model: "Yamaha Aerox 155",
    harga: 28900000,
    cc: 155,
    transmisi: "Automatic",
    gambar: "https://shop.yamaha-motor-india.com/cdn/shop/products/black_1200x.png?v=1680862604"
  },
  {
    brand: "Yamaha",
    negara: "Jepang",
    model: "Yamaha Fazzio",
    harga: 23700000,
    cc: 125,
    transmisi: "Automatic",
    gambar: "https://awsimages.detik.net.id/community/media/visual/2023/02/03/yamaha-fazzio-hybrid-connected-hybrid-2023-2.png?w=800"
  },
  {
    brand: "Yamaha",
    negara: "Jepang",
    model: "Yamaha R15",
    harga: 39900000,
    cc: 155,
    transmisi: "Manual",
    gambar: "https://www.checkraka.com/uploaded/img/content/130949/All%20New%20YAMAHA%20R15%20Born%20to%20Be%20One1%20%288%29.jpg"
  },
  {
    brand: "Suzuki",
    negara: "Jepang",
    model: "Suzuki Satria F150",
    harga: 29200000,
    cc: 150,
    transmisi: "Manual",
    gambar: "https://imgx.gridoto.com/crop/21x14%3A1438x902/700x0/photo/2022/01/02/suzuki-satria-f150jpg-20220102071010.jpg"
  },
  {
    brand: "Suzuki",
    negara: "Jepang",
    model: "Suzuki GSX-R150",
    harga: 35900000,
    cc: 150,
    transmisi: "Manual",
    gambar: "https://www.suzuki.co.id/uploads/GSX-R150%20Keyless%20Ignition%20-%20Met%20Tritone%20Blue.webp"
  },
  {
    brand: "Kawasaki",
    negara: "Jepang",
    model: "Kawasaki Ninja 250",
    harga: 66900000,
    cc: 250,
    transmisi: "Manual",
    gambar: "https://content2.kawasaki.com/ContentStorage/KMI/ProductTopFeature/1144/ab887faa-4a9d-459a-a2c1-aa8d8d635ce8.jpg?w=800"
  },
  {
    brand: "Kawasaki",
    negara: "Jepang",
    model: "Kawasaki W175",
    harga: 35700000,
    cc: 177,
    transmisi: "Manual",
    gambar: "https://www.naikmotor.com/wp-content/uploads/2025/12/26-BJ175J-G201-BK1.jpg"
  }
];

async function run() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI belum tersedia di backend/.env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB berhasil terhubung.");

    // Memperbarui dan menambahkan 12 motor katalog
    for (const item of catalog) {
      const brand = await Brand.findOneAndUpdate(
        { nama: item.brand },
        {
          nama: item.brand,
          negara: item.negara
        },
        {
          upsert: true,
          new: true
        }
      );

      await Motorcycle.findOneAndUpdate(
        { model: item.model },
        {
          brand: brand._id,
          model: item.model,
          harga: item.harga,
          gambar: item.gambar,
          warna: ["Hitam", "Merah"],
          spesifikasi: {
            kapasitasCc: item.cc,
            transmisi: item.transmisi,
            bahanBakar: "Bensin"
          }
        },
        {
          upsert: true,
          new: true,
          runValidators: true
        }
      );
    }

    // Memperbarui semua data yang mengandung nama Vario 160
    const varioResult = await Motorcycle.updateMany(
      {
        model: {
          $regex: "Vario 160",
          $options: "i"
        }
      },
      {
        $set: {
          gambar: varioImage
        }
      }
    );

    console.log("Katalog 12 motor berhasil diperbarui.");
    console.log("Data Vario ditemukan:", varioResult.matchedCount);
    console.log("Foto Vario diperbarui:", varioResult.modifiedCount);

  } catch (error) {
    console.error("Gagal:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
