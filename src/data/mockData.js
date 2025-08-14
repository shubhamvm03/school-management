// src/data/mockData.js

// Dashboard Data - This was missing in your file
export const dashboardData = {
  stats: {
    totalStudents: 245,
    totalClasses: 8,
    avgPerformance: 86.2,
    topPerformer: {
      name: "Aarav Sharma - Class 8",
      points: 865
    }
  },
  
  classDistribution: [
    { class: "Class 1", students: 28 },
    { class: "Class 2", students: 32 },
    { class: "Class 3", students: 30 },
    { class: "Class 4", students: 35 },
    { class: "Class 5", students: 31 },
    { class: "Class 6", students: 29 },
    { class: "Class 7", students: 33 },
    { class: "Class 8", students: 27 }
  ],
  
  performanceData: [
    { label: "Excellent (90-100%)", percentage: 35, color: "#4facfe" },
    { label: "Good (80-89%)", percentage: 40, color: "#43e97b" },
    { label: "Average (70-79%)", percentage: 20, color: "#fab942" },
    { label: "Needs Improvement", percentage: 5, color: "#ff6b6b" }
  ],
  
  leaderboard: [
    {
      id: 1,
      name: "Aarav Sharma",
      class: "Class 8",
      points: 865,
      accuracy: 96,
      streak: 15
    },
    {
      id: 2,
      name: "Ananya Verma",
      class: "Class 7",
      points: 310,
      accuracy: 94,
      streak: 12
    },
    {
      id: 3,
      name: "Ishaan Patel",
      class: "Class 6",
      points: 210,
      accuracy: 93,
      streak: 8
    },
    {
      id: 4,
      name: "Priya Reddy",
      class: "Class 5",
      points: 185,
      accuracy: 92,
      streak: 6
    },
    {
      id: 5,
      name: "Rohan Gupta",
      class: "Class 4",
      points: 170,
      accuracy: 91,
      streak: 5
    },
    {
      id: 6,
      name: "Simran Kaur",
      class: "Class 3",
      points: 155,
      accuracy: 90,
      streak: 4
    },
    {
      id: 7,
      name: "Kavya Nair",
      class: "Class 2",
      points: 148,
      accuracy: 89,
      streak: 7
    },
    {
      id: 8,
      name: "Arjun Mehta",
      class: "Class 6",
      points: 142,
      accuracy: 88,
      streak: 3
    },
    {
      id: 9,
      name: "Meera Joshi",
      class: "Class 5",
      points: 136,
      accuracy: 87,
      streak: 9
    },
    {
      id: 10,
      name: "Vivaan Kulkarni",
      class: "Class 1",
      points: 128,
      accuracy: 86,
      streak: 2
    }
  ]
};

// Students Data - Your existing data
export const studentsData = [
  {
    id: 1,
    name: "Aarav Sharma",
    class: "Class 8",
    accuracy: 96,
    points: 865,
    lessons: 70,
    streak: 15,
    avatar: "AS"
  },
  {
    id: 2,
    name: "Ananya Verma",
    class: "Class 7",
    accuracy: 94,
    points: 310,
    lessons: 48,
    streak: 12,
    avatar: "AV"
  },
  {
    id: 3,
    name: "Ishaan Patel",
    class: "Class 6",
    accuracy: 93,
    points: 210,
    lessons: 40,
    streak: 8,
    avatar: "IP"
  },
  {
    id: 4,
    name: "Priya Reddy",
    class: "Class 5",
    accuracy: 92,
    points: 185,
    lessons: 35,
    streak: 6,
    avatar: "PR"
  },
  {
    id: 5,
    name: "Rohan Gupta",
    class: "Class 4",
    accuracy: 91,
    points: 170,
    lessons: 31,
    streak: 5,
    avatar: "RG"
  },
  {
    id: 6,
    name: "Simran Kaur",
    class: "Class 3",
    accuracy: 90,
    points: 155,
    lessons: 29,
    streak: 4,
    avatar: "SK"
  },
  {
    id: 7,
    name: "Kavya Nair",
    class: "Class 2",
    accuracy: 89,
    points: 148,
    lessons: 26,
    streak: 7,
    avatar: "KN"
  },
  {
    id: 8,
    name: "Arjun Mehta",
    class: "Class 6",
    accuracy: 88,
    points: 142,
    lessons: 24,
    streak: 3,
    avatar: "AM"
  },
  {
    id: 9,
    name: "Meera Joshi",
    class: "Class 5",
    accuracy: 87,
    points: 136,
    lessons: 22,
    streak: 9,
    avatar: "MJ"
  },
  {
    id: 10,
    name: "Vivaan Kulkarni",
    class: "Class 1",
    accuracy: 86,
    points: 128,
    lessons: 20,
    streak: 2,
    avatar: "VK"
  },
  {
    id: 11,
    name: "Rahul Deshmukh",
    class: "Class 7",
    accuracy: 85,
    points: 122,
    lessons: 18,
    streak: 3,
    avatar: "RD"
  },
  {
    id: 12,
    name: "Manya Singh",
    class: "Class 6",
    accuracy: 84,
    points: 118,
    lessons: 16,
    streak: 2,
    avatar: "MS"
  },
  {
    id: 13,
    name: "Aditi Menon",
    class: "Class 3",
    accuracy: 85,
    points: 105,
    lessons: 15,
    streak: 1,
    avatar: "AM"
  },
  {
    id: 14,
    name: "Nikhil Bansal",
    class: "Class 4",
    accuracy: 83,
    points: 98,
    lessons: 14,
    streak: 4,
    avatar: "NB"
  }
];

// Analytics Data - Your existing data
export const analyticsData = {
  totalLearningHours: 2847,
  lessonsCompleted: 1892,
  avgSessionTime: 24,
  activeStudents: 156,
  
  engagementTrends: [
    { month: "Jan", hours: 420 },
    { month: "Feb", hours: 380 },
    { month: "Mar", hours: 460 },
    { month: "Apr", hours: 520 },
    { month: "May", hours: 580 },
    { month: "Jun", hours: 487 }
  ],
  
  skillPerformance: [
    { skill: "Vocabulary", score: 82, improvement: 5 },
    { skill: "Grammar", score: 78, improvement: 8 },
    { skill: "Pronunciation", score: 76, improvement: 12 },
    { skill: "Listening", score: 85, improvement: 3 },
    { skill: "Speaking", score: 74, improvement: 15 }
  ]
};
