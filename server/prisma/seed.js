const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  // 1. Clean existing data
  await prisma.savedCollege.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.review.deleteMany();
  await prisma.message.deleteMany();
  await prisma.mentorProfile.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();

  console.log("Database cleared.");

  // 2. Create Colleges (Real-world data as requested previously)
  const collegesData = [
    {
      name: "Newton School of Technology",
      location: "Sonipat, Haryana (Delhi NCR)",
      fees: "₹4.5 Lakhs/year",
      description: "A global bachelor's degree in Computer Science and AI, focused on industry-readiness and practical coding.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
      website: "https://www.newtonschool.co/newton-school-of-technology-nst/home",
      youtube: "https://www.youtube.com/@NewtonSchoolofTechnology/videos",
      targetStudents: "Aspiring software engineers and tech leaders.",
      highlights: ["Google-vetted curriculum", "International study tour", "6-month internship"]
    },
    {
      name: "Scaler School of Technology",
      location: "Bengaluru, Karnataka",
      fees: "₹3.5 Lakhs/year",
      description: "An undergraduate program built by industry leaders to create the next generation of software engineers.",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1964&auto=format&fit=crop",
      website: "https://www.scaler.com/school-of-technology",
      youtube: "https://www.youtube.com/@ScalerSchoolOfTechnology/videos",
      targetStudents: "Tech enthusiasts wanting Bengaluru exposure.",
      highlights: ["Top-tier mentors", "Project-based learning", "Industry integration"]
    },
    {
      name: "Polaris School of Technology",
      location: "Bengaluru, Karnataka",
      fees: "₹4.0 Lakhs/year",
      description: "A tech institution focusing on building products and startups from day one.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
      website: "https://polariscampus.com/",
      youtube: "https://www.youtube.com/@polariscampus/videos",
      targetStudents: "Builders and creators.",
      highlights: ["Campus in tech park", "Active founder faculty", "AI-first curriculum"]
    },
    {
      name: "PW Institute of Innovation (PW IOI)",
      location: "Bengaluru, Karnataka",
      fees: "₹2.5 Lakhs/year",
      description: "Affordable, high-quality tech education focused on innovation and problem-solving.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop",
      website: "https://www.pwioi.com/",
      youtube: "https://www.youtube.com/@PhysicsWallah",
      targetStudents: "Hardworking students looking for innovation.",
      highlights: ["Affordable pricing", "PW community access", "Practical labs"]
    }
  ];

  for (const college of collegesData) {
    await prisma.college.create({ data: college });
  }
  console.log("Colleges seeded.");

  // 3. Create Admin User only (No demo mentors/students)
  const hashedAdminPassword = await bcrypt.hash('admin123', 12);
  await prisma.user.create({
    data: {
      email: "admin@collegeconnect.com",
      password: hashedAdminPassword,
      name: "Admin User",
      role: "ADMIN"
    }
  });

  console.log("-----------------------------------------------");
  console.log("SEEDING COMPLETED SUCCESSFULLY");
  console.log("Demo mentors removed. Listing is now empty/real-time.");
  console.log("Admin Credentials: admin@collegeconnect.com / admin123");
  console.log("-----------------------------------------------");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
