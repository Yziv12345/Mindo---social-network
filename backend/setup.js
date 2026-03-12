#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up MindDo Backend with MongoDB...\n');

function runCommand(command, description) {
  console.log(`🔄 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit', cwd: __dirname });
    console.log(`✅ ${description} completed\n`);
  } catch (error) {
    console.error(`❌ ${description} failed:`, error.message);
    process.exit(1);
  }
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${description} exists`);
    return true;
  } else {
    console.log(`❌ ${description} not found`);
    return false;
  }
}

// Check if .env file exists
if (!checkFile('.env', '.env file')) {
  console.log('📋 Creating .env file from template...');
  try {
    fs.copyFileSync('env.example', '.env');
    console.log('✅ .env file created');
    console.log('⚠️  Please update the DATABASE_URL in .env file if needed\n');
  } catch (error) {
    console.error('❌ Failed to create .env file:', error.message);
  }
}

// Install dependencies
runCommand('npm install', 'Installing dependencies');

// Generate Prisma client
runCommand('npx prisma generate', 'Generating Prisma client');

// Check if MongoDB is running (optional)
console.log('🔄 Checking MongoDB connection...');
try {
  // This will try to connect to MongoDB
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  
  // Test connection
  prisma.$connect().then(async () => {
    console.log('✅ MongoDB connection successful');
    
    // Push schema to database
    console.log('🔄 Pushing schema to database...');
    runCommand('npx prisma db push', 'Pushing schema to database');
    
    // Seed database
    console.log('🌱 Seeding database with sample data...');
    runCommand('npm run prisma:seed', 'Seeding database');
    
    await prisma.$disconnect();
    
    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📚 Next steps:');
    console.log('   1. Start the development server: npm run dev');
    console.log('   2. Open health check: http://localhost:5000/health');
    console.log('   3. View database: npm run prisma:studio');
    console.log('\n👤 Demo login credentials:');
    console.log('   Email: demo@minddo.com');
    console.log('   Password: password123');
    
  }).catch(async (error) => {
    console.log('⚠️  MongoDB not accessible:', error.message);
    console.log('\n🔧 To start MongoDB:');
    console.log('   Option 1: docker-compose up -d mongodb');
    console.log('   Option 2: brew services start mongodb-community@7.0');
    console.log('   Option 3: Update DATABASE_URL in .env for MongoDB Atlas');
    
    await prisma.$disconnect();
    
    console.log('\n📋 Manual setup required:');
    console.log('   1. Start MongoDB');
    console.log('   2. Run: npm run prisma:push');
    console.log('   3. Run: npm run prisma:seed');
    console.log('   4. Run: npm run dev');
  });
  
} catch (error) {
  console.log('⚠️  Could not test MongoDB connection:', error.message);
  console.log('\n📋 Manual steps required:');
  console.log('   1. Start MongoDB');
  console.log('   2. Run: npm run prisma:push');
  console.log('   3. Run: npm run prisma:seed');
  console.log('   4. Run: npm run dev');
}
