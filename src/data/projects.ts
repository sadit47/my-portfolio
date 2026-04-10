import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "dormitory-system",
    title: "Dormitory Management System",
    shortDescription:
      "A web application for managing rooms, tenants, invoices, repairs, payments, and announcements.",
    description:
      "This project was developed to improve dormitory operations by providing a clear management workflow for rooms, tenants, invoices, payments, repair requests, and announcements.",
    techStack: [
      "Laravel",
      "React",
      "MySQL",
      "REST API",
      "Laravel Sanctum",
      "Docker",
    ],
    features: [
      "Role-based access for admin and tenant",
      "Room and tenant management",
      "Invoice and payment tracking",
      "Repair request management",
      "Announcements and notifications",
    ],
    challenges: [
      {
        problem:
          "Managing access control for admin and tenant users across multiple modules became difficult as the project grew.",
        solution:
          "I separated route groups clearly by role and protected sensitive endpoints with Laravel Sanctum.",
      },
      {
        problem:
          "Frontend and backend integration for invoices and payments could easily become inconsistent.",
        solution:
          "I standardized API response structures and aligned field naming between frontend and backend.",
      },
    ],
    githubUrl: "https://github.com/sadit47/Dormitory-services",
    demoUrl: "https://dormitory-services.vercel.app/tenant/login",
    image: "/images/projects/dormitory-cover.jpg",
    category: "management",
    featured: true,
  },
  {
    slug: "e-learning-system",
    title: "E-Learning System",
    shortDescription:
      "A learning platform with course management, lessons, quizzes, progress tracking, and certificates.",
    description:
      "This platform was designed to support online learning with multiple roles including admin, instructor, and student.",
    techStack: [
      "Laravel",
      "React",
      "MySQL",
      "REST API",
      "Docker",
      "Tailwind CSS",
    ],
    features: [
      "Admin, instructor, and student roles",
      "Course and lesson management",
      "Quiz and score tracking",
      "Learning progress tracking",
      "Certificate support",
    ],
    challenges: [
      {
        problem:
          "Supporting multiple user roles with different responsibilities required careful system design.",
        solution:
          "I separated access and business logic by role and designed database relationships clearly.",
      },
      {
        problem:
          "Tracking course progress and quiz status consistently across the system was complex.",
        solution:
          "I designed clear relational structures for enrollments, progress, and quiz attempts.",
      },
    ],
    githubUrl: "https://github.com/sadit47/E-Learining-system",
    demoUrl: null,
    image: "/images/projects/elearning-cover.jpg",
    category: "learning",
    featured: true,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}