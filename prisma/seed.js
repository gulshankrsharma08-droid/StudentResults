const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
    },
  });
  console.log('Admin user created:', admin.username);

  // Create Lecturer
  const lecturerPassword = await bcrypt.hash('password123', 10);
  const lecturer1 = await prisma.lecturer.upsert({
    where: { username: 'lecturer1' },
    update: {},
    create: {
      username: 'lecturer1',
      password: lecturerPassword,
      name: 'Dr. Jane Smith',
    },
  });
  console.log('Lecturer user created:', lecturer1.username);

  // Create second lecturer
  const lecturer2 = await prisma.lecturer.upsert({
    where: { username: 'lecturer2' },
    update: {},
    create: {
      username: 'lecturer2',
      password: lecturerPassword,
      name: 'Devdat ana',
    },
  });
  console.log('Lecturer user created:', lecturer2.username);

  // Create Semesters
  const sem1 = await prisma.semester.upsert({
    where: { name: 'Semester 1' },
    update: {},
    create: { name: 'Semester 1' },
  });
  const sem2 = await prisma.semester.upsert({
    where: { name: 'Semester 2' },
    update: {},
    create: { name: 'Semester 2' },
  });
  const sem3 = await prisma.semester.upsert({
    where: { name: 'Semester 3' },
    update: {},
    create: { name: 'Semester 3' },
  });
  const sem4 = await prisma.semester.upsert({
    where: { name: 'Semester 4' },
    update: {},
    create: { name: 'Semester 4' },
  });
  const sem5 = await prisma.semester.upsert({
    where: { name: 'Semester 5' },
    update: {},
    create: { name: 'Semester 5' },
  });
  const sem6 = await prisma.semester.upsert({
    where: { name: 'Semester 6' },
    update: {},
    create: { name: 'Semester 6' },
  });
  console.log('Semesters created');

  // Create Subjects
  const sub1 = await prisma.subject.upsert({
    where: { code: 'CS101' },
    update: { lecturerId: lecturer1.id },
    create: { name: 'Introduction to Computer Science', code: 'CS101', lecturerId: lecturer1.id },
  });
  const sub2 = await prisma.subject.upsert({
    where: { code: 'MATH101' },
    update: { lecturerId: lecturer1.id },
    create: { name: 'Calculus I', code: 'MATH101', lecturerId: lecturer1.id },
  });
  const sub3 = await prisma.subject.upsert({
    where: { code: 'ENG101' },
    update: { lecturerId: lecturer2.id },
    create: { name: 'English Composition', code: 'ENG101', lecturerId: lecturer2.id },
  });
  const sub4 = await prisma.subject.upsert({
    where: { code: 'DSA101' },
    update: {},
    create: { name: 'DSA', code: 'DSA101' },
  });
  const sub5 = await prisma.subject.upsert({
    where: { code: 'PY101' },
    update: {},
    create: { name: 'Python', code: 'PY101' },
  });
  console.log('Subjects created');

  // Create Student
  const student = await prisma.student.upsert({
    where: { studentId: 'STU001' },
    update: {},
    create: {
      studentId: 'STU001',
      name: 'John Doe',
      dob: '2000-01-01',
    },
  });
  console.log('Student created:', student.studentId);

  // Create second student
  const student2 = await prisma.student.upsert({
    where: { studentId: 'STU002' },
    update: {},
    create: {
      studentId: 'STU002',
      name: 'Gulshan Kumar',
      dob: '2000-01-02',
    },
  });
  console.log('Student created:', student2.studentId);

  // Create some Results
  // Make sure not to duplicate by checking first or just ignore if it exists (using unique constraint)
  try {
    await prisma.result.create({
      data: {
        studentId: student.id,
        semesterId: sem1.id,
        subjectId: sub1.id,
        marks: 85,
        grade: 'A',
      },
    });
    await prisma.result.create({
      data: {
        studentId: student.id,
        semesterId: sem1.id,
        subjectId: sub2.id,
        marks: 78,
        grade: 'B+',
      },
    });
    await prisma.result.create({
      data: {
        studentId: student.id,
        semesterId: sem1.id,
        subjectId: sub3.id,
        marks: 92,
        grade: 'A+',
      },
    });
    console.log('Results created');
  } catch (error) {
    console.log('Results might already exist');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
