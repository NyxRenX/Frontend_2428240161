require("dotenv").config();
const mongoose = require("mongoose");
const Brand = require("./models/Brand");
const Motorcycle = require("./models/Motorcycle");
const photo = "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85";
const catalog = [
["Honda","Jepang","Honda Beat Deluxe",18900000,110,"Automatic"],["Honda","Jepang","Honda Vario 160",27500000,160,"Automatic"],["Honda","Jepang","Honda PCX 160",32700000,160,"Automatic"],["Honda","Jepang","Honda CBR150R",37600000,150,"Manual"],
["Yamaha","Jepang","Yamaha NMAX 155",32500000,155,"Automatic"],["Yamaha","Jepang","Yamaha Aerox 155",28900000,155,"Automatic"],["Yamaha","Jepang","Yamaha Fazzio",23700000,125,"Automatic"],["Yamaha","Jepang","Yamaha R15",39900000,155,"Manual"],
["Suzuki","Jepang","Suzuki Satria F150",29200000,150,"Manual"],["Suzuki","Jepang","Suzuki GSX-R150",35900000,150,"Manual"],["Kawasaki","Jepang","Kawasaki Ninja 250",66900000,250,"Manual"],["Kawasaki","Jepang","Kawasaki W175",35700000,177,"Manual"]
];
async function run(){if(!process.env.MONGODB_URI)throw new Error("MONGODB_URI belum ada di backend/.env");await mongoose.connect(process.env.MONGODB_URI);for(const [nama,negara,model,harga,cc,transmisi] of catalog){const brand=await Brand.findOneAndUpdate({nama},{nama,negara},{upsert:true,new:true,setDefaultsOnInsert:true});await Motorcycle.findOneAndUpdate({model},{brand:brand._id,model,harga,warna:["Hitam","Merah"],gambar:photo,spesifikasi:{kapasitasCc:cc,transmisi,bahanBakar:"Bensin"}},{upsert:true,new:true,setDefaultsOnInsert:true});}console.log("Katalog contoh selesai: 12 motor ditambahkan/diperbarui. Data lain tetap dipertahankan.");await mongoose.disconnect();}
run().catch(async e=>{console.error(e.message);await mongoose.disconnect();process.exit(1)});
