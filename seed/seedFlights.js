// backend/seed/seedFlights.js
const mongoose = require("mongoose");
const Flight = require("../models/Flight");
require('dotenv').config();

async function main(){
  await mongoose.connect(process.env.MONGO_URI);
  await Flight.deleteMany({});
  await Flight.create([
    { airline: "IndiGo", flightNumber: "6E123", from: "New York", to: "USA", departure: new Date("2026-01-10T08:00:00Z"), price: 25000 },
    { airline: "Air India", flightNumber: "AI404", from: "New York", to: "USA", departure: new Date("2026-01-10T16:00:00Z"), price: 28000 }
  ]);
  console.log("Seeded flights.");
  process.exit();
}
main().catch(e => console.error(e));
