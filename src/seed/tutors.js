const Tutor = require('../models/Tutor');

async function seedTutors() {
  const subjects = ['Math', 'Physics', 'Chemistry', 'Biology', 'English', 'History'];
  const names = Array.from({ length: 50 }, (_, i) => `Tutor ${i + 1}`);

  try {
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const subject = subjects[i % subjects.length];
      const bio = `Experienced ${subject} tutor with a passion for teaching and student success.`;
      await Tutor.create(name, subject, bio);
    }
    console.log('✅ Seeded 50 tutors using Tutor model');
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    process.exit(0);
  }
}

seedTutors();
