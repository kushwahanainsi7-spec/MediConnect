import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
dotenv.config();

import Doctor from './models/Doctor.js';
import Patient from './models/Patient.js';

const SAMPLE_DOCTORS = [
  {
    name: 'Arjun Mehta', email: 'arjun.mehta@mediconnect.com',
    specialization: 'Cardiologist', experience: 12, fees: 800,
    qualifications: 'MBBS, MD (Cardiology) — AIIMS New Delhi',
    bio: 'Cardiologist with 12 years of experience in interventional cardiology.',
    city: 'New Delhi', address: '12, Ansari Road, Daryaganj',
    coordinates: { lat: 28.6448, lng: 77.2167 },
    availableDays: ['Monday', 'Wednesday', 'Friday'],
  },
  {
    name: 'Priya Sharma', email: 'priya.sharma@mediconnect.com',
    specialization: 'Dermatologist', experience: 8, fees: 600,
    qualifications: 'MBBS, MD (Dermatology) — Maulana Azad Medical College',
    bio: 'Specializing in acne, eczema, psoriasis, and cosmetic dermatology.',
    city: 'New Delhi', address: '45, Connaught Place, Central Delhi',
    coordinates: { lat: 28.6315, lng: 77.2167 },
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
  },
  {
    name: 'Rajiv Kumar', email: 'rajiv.kumar@mediconnect.com',
    specialization: 'General Physician', experience: 15, fees: 400,
    qualifications: 'MBBS — Delhi University, Fellowship in Internal Medicine',
    bio: 'General physician providing comprehensive primary care for all ages.',
    city: 'New Delhi', address: '78-A, Lajpat Nagar II',
    coordinates: { lat: 28.5675, lng: 77.2436 },
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  },
  {
    name: 'Sneha Iyer', email: 'sneha.iyer@mediconnect.com',
    specialization: 'Neurologist', experience: 10, fees: 900,
    qualifications: 'MBBS, DM (Neurology) — National Institute of Mental Health',
    bio: 'Neurologist specializing in headaches, epilepsy, and stroke management.',
    city: 'Mumbai', address: '14, Marine Lines, South Mumbai',
    coordinates: { lat: 18.9522, lng: 72.8196 },
    availableDays: ['Monday', 'Wednesday', 'Friday'],
  },
  {
    name: 'Vikram Patel', email: 'vikram.patel@mediconnect.com',
    specialization: 'Orthopedist', experience: 14, fees: 700,
    qualifications: 'MBBS, MS (Orthopaedics) — KEM Hospital Mumbai',
    bio: 'Orthopedic surgeon with expertise in joint replacement and sports injuries.',
    city: 'Mumbai', address: '230, Linking Road, Bandra West',
    coordinates: { lat: 19.0544, lng: 72.8356 },
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
  },
  {
    name: 'Ananya Nair', email: 'ananya.nair@mediconnect.com',
    specialization: 'Pediatrician', experience: 9, fees: 500,
    qualifications: 'MBBS, MD (Pediatrics) — Amrita Institute of Medical Sciences',
    bio: 'Caring for children from birth through adolescence with a gentle approach.',
    city: 'Bangalore', address: '67, Indiranagar 12th Main, Bengaluru',
    coordinates: { lat: 12.9784, lng: 77.6408 },
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  },
  {
    name: 'Suresh Gupta', email: 'suresh.gupta@mediconnect.com',
    specialization: 'Ophthalmologist', experience: 11, fees: 650,
    qualifications: 'MBBS, MS (Ophthalmology) — Sankara Nethralaya Chennai',
    bio: 'Eye specialist with extensive experience in cataract surgery and LASIK.',
    city: 'Chennai', address: '18, Anna Salai, Teynampet',
    coordinates: { lat: 13.0418, lng: 80.2341 },
    availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
  },
  {
    name: 'Kavitha Reddy', email: 'kavitha.reddy@mediconnect.com',
    specialization: 'Psychiatrist', experience: 7, fees: 1000,
    qualifications: 'MBBS, MD (Psychiatry) — NIMHANS Bangalore',
    bio: 'Providing compassionate mental health care with evidence-based treatment.',
    city: 'Bangalore', address: '45, Koramangala 5th Block, Bengaluru',
    coordinates: { lat: 12.9316, lng: 77.6182 },
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
  },
];

const SAMPLE_PATIENTS = [
  { name: 'Rahul Singh', email: 'rahul@test.com', password: 'test123', phone: '9876543210', age: 28, gender: 'male' },
  { name: 'Pooja Verma', email: 'pooja@test.com', password: 'test123', phone: '9876543211', age: 32, gender: 'female' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing
    await Doctor.deleteMany({});
    await Patient.deleteMany({});
    console.log('🗑️  Cleared existing doctors and patients');

    // Seed doctors
    const defaultPassword = await bcrypt.hash('doctor123', 12);
    const doctors = await Promise.all(
      SAMPLE_DOCTORS.map(d => Doctor.create({ ...d, password: defaultPassword }))
    );
    console.log(`✅ Seeded ${doctors.length} doctors`);

    // Seed test patients
    const patients = await Promise.all(
      SAMPLE_PATIENTS.map(p => Patient.create(p))
    );
    console.log(`✅ Seeded ${patients.length} test patients`);

    console.log('\n📋 Test Credentials:');
    console.log('─────────────────────────────────────────');
    console.log('Patients:');
    SAMPLE_PATIENTS.forEach(p => console.log(`  ${p.email} / ${p.password}`));
    console.log('\nDoctors:');
    SAMPLE_DOCTORS.forEach(d => console.log(`  ${d.email} / doctor123`));
    console.log('─────────────────────────────────────────');

  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected');
    process.exit(0);
  }
}

seed();
