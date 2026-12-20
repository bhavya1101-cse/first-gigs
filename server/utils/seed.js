import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Gig from "../models/Gig.js";
import Application from "../models/Application.js";

// All brands below are fictional demo data.
const days = (n) => new Date(Date.now() + n * 86400000);
const ago = (h) => new Date(Date.now() - h * 3600000);

export async function seedDatabase() {
  await Promise.all([User.deleteMany({}), Gig.deleteMany({}), Application.deleteMany({})]);
  const password = await bcrypt.hash("demo1234", 10);

  // ---------- Employers ----------
  const [cafe, fest, startup, studio, ngo] = await User.insertMany([
    { name: "Ravi Teja", email: "cafe@stgigs.demo", password, role: "employer", company: "Brew & Bloom Café", verified: true },
    { name: "Sneha Reddy", email: "fest@stgigs.demo", password, role: "employer", company: "Kalakriti Fest '27", verified: true },
    { name: "Arjun Rao", email: "startup@stgigs.demo", password, role: "employer", company: "Tiffin Tales", verified: true },
    { name: "Meera Iyer", email: "studio@stgigs.demo", password, role: "employer", company: "Pixel Pickle Studio", verified: true },
    { name: "Kiran Kumar", email: "ngo@stgigs.demo", password, role: "employer", company: "Books for Bastis", verified: false },
  ]);

  // ---------- Students ----------
  const [priya, rahul, ananya, farhan] = await User.insertMany([
    { name: "Priya Sharma", email: "student@stgigs.demo", password, role: "student", college: "BVRIT Narsapur",
      skills: ["Canva", "Content Writing", "Instagram"], level: "beginner", xp: 50, badges: ["First Step"] },
    { name: "Rahul Varma", email: "rahul@stgigs.demo", password, role: "student", college: "CBIT",
      skills: ["Canva", "Photography", "Instagram"], level: "beginner", xp: 120, badges: ["First Step"] },
    { name: "Ananya Das", email: "ananya@stgigs.demo", password, role: "student", college: "VNR VJIET",
      skills: ["Content Writing", "Instagram", "Video Editing"], level: "intermediate", xp: 340, earnings: 1500,
      badges: ["First Step", "Got Picked", "First Payout", "First ₹500"] },
    { name: "Farhan Ali", email: "farhan@stgigs.demo", password, role: "student", college: "MGIT",
      skills: ["Figma", "Canva"], level: "beginner", xp: 20, badges: ["First Step"] },
  ]);

  // ---------- Gigs ----------
  const g = (employer, data) => ({
    employer: employer._id, brand: employer.company, verified: employer.verified,
    trust: { level: "safe", flags: [] }, ...data,
  });

  const gigs = await Gig.insertMany([
    g(cafe, { title: "Write 10 Instagram captions for our winter menu", category: "Writing", pay: 500, duration: "2 days",
      location: "Remote", skills: ["Content Writing", "Instagram"], beginnerFriendly: true, deadline: days(4),
      description: "We're launching 5 winter drinks and need fun, short captions that sound like college students, not ads.",
      proofTask: "Write 2 captions for our new 'Gulab Jamun Latte'. Keep each under 20 words." }),
    g(cafe, { title: "Design a weekend offer poster", category: "Design", pay: 400, duration: "1 day", location: "Remote",
      skills: ["Canva"], beginnerFriendly: true, deadline: days(3),
      description: "One A4 poster + one Instagram post for our '2 coffees for ₹199' weekend offer.",
      proofTask: "Describe in 3–4 lines how you'd lay out the poster: colours, headline, and what goes where." }),
    g(fest, { title: "Fest Instagram reels — 3 short edits", category: "Video", pay: 1200, duration: "4 days",
      location: "Remote", skills: ["Video Editing", "Instagram"], beginnerFriendly: true, deadline: days(6),
      description: "We'll share raw clips from rehearsals. You cut 3 reels of 15–20 seconds with trending audio.",
      proofTask: "Tell us the hook (first 2 seconds) you'd use for a dance rehearsal reel." }),
    g(fest, { title: "Event photographer for fest day 1", category: "Photography", pay: 1500, duration: "1 day",
      location: "Gachibowli, Hyderabad", skills: ["Photography"], beginnerFriendly: false, deadline: days(8),
      description: "Cover the inauguration and 2 performances. Your own phone/camera is fine; 40 edited photos.",
      proofTask: "Share a link to 3 photos you've taken (any subject) and one line on why you like them." }),
    g(startup, { title: "Name our new healthy tiffin plan", category: "Writing", pay: 300, duration: "1 day",
      location: "Remote", skills: ["Content Writing"], beginnerFriendly: true, deadline: days(2),
      description: "We need 10 catchy name ideas for a ₹99 healthy lunch box for students and office-goers.",
      proofTask: "Give us your 3 best name ideas with one line each on why." }),
    g(startup, { title: "Landing page in React (single page)", category: "Tech", pay: 3000, duration: "5 days",
      location: "Remote", skills: ["React", "Tailwind"], beginnerFriendly: false, deadline: days(10),
      description: "Build a responsive single-page site from our Figma file. Deploy on Vercel.",
      proofTask: "Share a GitHub or live link to something you've built and one line on what you'd do first." }),
    g(studio, { title: "Turn 5 screens into a Figma prototype", category: "Design", pay: 1000, duration: "3 days",
      location: "Remote", skills: ["Figma"], beginnerFriendly: true, deadline: days(5),
      description: "We have static screens. Connect them into a clickable prototype with simple transitions.",
      proofTask: "Explain in 3 lines how you'd decide the flow between onboarding, home and checkout." }),
    g(studio, { title: "Carousel post: '5 design tips for beginners'", category: "Design", pay: 600, duration: "2 days",
      location: "Remote", skills: ["Canva", "Content Writing"], beginnerFriendly: true, deadline: days(5),
      description: "A 6-slide Instagram carousel. We give the brand colours, you write and design.",
      proofTask: "Write the text for slide 1 (the hook) and slide 2 (tip #1)." }),
    g(ngo, { title: "Volunteer-to-paid: reading session photos", category: "Photography", pay: 350, duration: "1 day",
      location: "Madhapur, Hyderabad", skills: ["Photography", "Instagram"], beginnerFriendly: true, deadline: days(7),
      description: "Click photos at our Saturday reading session for kids and post 1 story on our page.",
      proofTask: "How would you photograph kids respectfully? 2–3 lines." }),
    g(cafe, { title: "Google review reply templates", category: "Writing", pay: 350, duration: "1 day", location: "Remote",
      skills: ["Content Writing"], beginnerFriendly: true, deadline: days(3),
      description: "Write 8 friendly reply templates for good, average and bad reviews.",
      proofTask: "Write a polite reply to: 'Coffee was cold and service was slow.'" }),
  ]);

  // ---------- Applications (so dashboards aren't empty) ----------
  const [captions, poster, reels, , naming] = gigs;
  const h = (...steps) => steps.map(([status, hoursAgo, note]) => ({ status, at: ago(hoursAgo), note }));

  await Application.insertMany([
    // Priya: one shortlisted, one waiting — leaves the café captions gig open for the live demo
    { gig: naming._id, student: priya._id, proofAnswer: "1) LunchLite — light on the pocket and the stomach. 2) Dabba Fit. 3) Tiffin Tuesday Club.",
      pitch: "I write short, catchy lines for my college club's posts and would love to name your plan.",
      matchScore: 84, matchReasons: ["You already know Content Writing", "No experience needed"], status: "shortlisted",
      history: h(["applied", 30, "Application sent"], ["shortlisted", 6, "You're shortlisted!"]) },
    { gig: reels._id, student: priya._id, proofAnswer: "Open on the loudest beat with a freeze-frame mid-jump, text: 'POV: 3 days to fest'.",
      matchScore: 61, matchReasons: ["You already know Instagram", "No experience needed"], status: "applied",
      history: h(["applied", 4, "Application sent"]) },

    // Café captions gig: three applicants at different stages for the employer demo
    { gig: captions._id, student: ananya._id, proofAnswer: "1) Gulab jamun, but make it sip-able. ☕ 2) Your mom's dessert just enrolled in coffee school.",
      pitch: "I've written captions for 2 local brands and love playful food copy.", matchScore: 92,
      matchReasons: ["You already know Content Writing and Instagram", "No experience needed"], status: "shortlisted",
      history: h(["applied", 20, "Application sent"], ["shortlisted", 3, "You're shortlisted!"]) },
    { gig: captions._id, student: rahul._id, proofAnswer: "1) Sweet, warm and slightly extra — just like you. 2) Winter called. It ordered a Gulab Jamun Latte.",
      matchScore: 70, matchReasons: ["You already know Instagram", "No experience needed"], status: "applied",
      history: h(["applied", 2, "Application sent"]) },

    // Poster gig: one submitted, ready for "approve & pay"
    { gig: poster._id, student: farhan._id, proofAnswer: "Dark brown background, big cream headline '2 for ₹199', two cups centred, offer dates in a yellow strip at the bottom.",
      matchScore: 88, matchReasons: ["You already know Canva", "No experience needed"], status: "submitted",
      workLink: "https://www.canva.com/design/demo-poster", history: h(
        ["applied", 48, "Application sent"], ["shortlisted", 40, "You're shortlisted!"],
        ["selected", 30, "You're selected — payment is secured by st."], ["submitted", 1, "Work submitted for review"]) },
  ]);

  console.log("Demo data loaded: student@stgigs.demo / cafe@stgigs.demo (password demo1234)");
}

// Allow `npm run seed`
if (process.argv[1]?.endsWith("seed.js")) {
  const { default: mongoose } = await import("mongoose");
  const dns = await import("dns");
  await import("dotenv/config");
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  await mongoose.connect(process.env.MONGO_URI);
  await seedDatabase();
  await mongoose.disconnect();
}
