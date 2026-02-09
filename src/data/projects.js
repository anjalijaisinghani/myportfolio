import ride_share from "../assets/images/ride_share.png";
import expense from "../assets/images/expense.png";
import spotify from "../assets/images/spotify.png";
import amazon from "../assets/images/amazon.png";
import starbugs from "../assets/images/starbugs.png";
import netflix from "../assets/images/Netflix.png";
import bus from "../assets/images/bus.png";
import bank from "../assets/images/bank.png";
import { details, image } from "framer-motion/client";


export const projects = [
  {
    title: "Ride-Share 🚗",
     image: ride_share,
    description:
      "A modern ride-sharing platform connecting drivers and passengers with secure authentication and optimized ride matching.",
    tech: ["React", "Spring Boot", "Spring Data JPA", "MySQL", "BCrypt"],
    github: "https://github.com/anjalijaisinghani/Ride-Share",
    
       details: [
      "Full-Stack Java Project with real-world ride-sharing workflow",
      "Backend developed using Spring Boot and Spring Data JPA",
      "Frontend built with React.js for an interactive user experience",
      "Secure authentication using BCrypt password hashing",
      "Relational MySQL database schema optimized for ride matching",
    ],
  },
  {
    title: "Expense Tracker App 💰",
    image: expense,
    description:
      "Track, analyze, and manage expenses effortlessly with a clean and user-friendly interface.",
    tech: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/anjalijaisinghani/expenseXpert",
    
    details: [
  "Web-based application to track, analyze, and manage daily expenses",
  "Built using Python and Django following the MVC architecture",
  "Allows users to categorize expenses for better financial insights",
  "Persistent data storage implemented using SQLite",
  "Clean and responsive UI designed with HTML and CSS",
]

  },
  {
    title: "Bus Booking System 🚌",
    image: bus,
    description:
      "A Java-based bus ticket booking system with separate admin and user modules.",
    tech: ["Java", "MySQL", "JDBC", "Java Swing"],
    github: "https://github.com/anjalijaisinghani/busook",
   details: [
  "Java-based bus ticket booking system with admin and user modules",
  "Admin can add buses, routes, and manage schedules",
  "Users can view available buses and book tickets",
  "Database connectivity handled using JDBC",
  "MySQL used for storing booking and user data",
]


  },
  {
    title: "Bank Management System 🏦",
    image: bank,
    description:
      "Desktop banking application supporting login, deposits, withdrawals, balance enquiry, and mini statements.",
    tech: ["Java", "Java Swing", "MySQL", "JDBC"],
    github: "https://github.com/anjalijaisinghani/bank-management-system",
    details: [
  "Desktop-based banking application developed using Java Swing",
  "Supports login, deposit, withdrawal, balance enquiry, and mini statements",
  "Backend database operations handled using JDBC",
  "MySQL used to store customer and transaction details",
  "Focused on understanding core Java and database connectivity",
]

    
  },
  {
    title: "Spotify Clone Music Player 🎵",
        image: spotify,
    description:
      "A responsive music player inspired by Spotify with interactive controls and clean UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/anjalijaisinghani/spotify",
     
    details: [
  "Frontend music player inspired by Spotify’s UI",
  "Built using HTML, CSS, and JavaScript",
  "Includes play, pause, next, and previous controls",
  "Implemented interactive progress bar for track duration",
  "Focused on responsive design and JavaScript DOM manipulation",
]    
  },
  {
    title: "Amazon Sales Analysis Dashboard 📊",
        image: amazon,
    description:
      "An interactive Tableau dashboard to analyze and visualize Amazon sales data.",
    tech: ["Tableau"],
    github: "https://github.com/anjalijaisinghani/Amazon-sales-Analysis-Dashboard",

details: [
  "Interactive data visualization dashboard built using Tableau",
  "Analyzed Amazon sales data to identify trends and patterns",
  "Created dynamic charts for revenue, product performance, and regions",
  "Used filters and parameters for better data exploration",
  "Focused on transforming raw data into business insights",
]


},
  {
    title: "Starbugs Sales Dashboard ☕",
        image: starbugs,
    description:
      "A visually appealing Power BI dashboard built for Starbucks-like sales data analysis.",
    tech: ["Power BI"],
    github: "https://github.com/anjalijaisinghani/starbugs-dashboard",
    details: [
  "Power BI dashboard designed for Starbucks-like sales data",
  "Visualized key metrics such as revenue, orders, and top products",
  "Used slicers and interactive visuals for dynamic analysis",
  "Applied data cleaning and transformation techniques",
  "Focused on storytelling through clean and intuitive visuals",
]

    
  },
  {
    title: "Netflix Movies & TV Shows Dashboard 🎬",
    image: netflix,
    description:
      "An interactive Power BI dashboard providing insights into Netflix’s content library.",
    tech: ["Power BI"],
    github: "https://github.com/anjalijaisinghani/Netflix_data_dashboard",
    details: [
  "Interactive Power BI dashboard analyzing Netflix’s content library",
  "Visualized distribution of movies and TV shows across genres",
  "Analyzed release trends and country-wise content availability",
  "Used interactive filters for deep data exploration",
  "Focused on data-driven insights and clean dashboard design",
]

   
  },

];
