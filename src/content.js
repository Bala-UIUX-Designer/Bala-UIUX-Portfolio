// Edit this file to personalize the site with your final case studies and contact links.
export const profile = {
  name: "Bala Subramani G",
  role: "Product & UI/UX Designer",
  location: "Tamil Nadu, India",
  email: "", // add your professional email before publishing publicly
  whatsapp: "", // International number including country code
  linkedin: "",
  behance: "",
  dribbble: "",
  resume: "/assets/Bala-Subramani-G-Resume.pdf"
};
// Add the certificate at src/assets/login-360-certificate.pdf to enable downloads.
const certificates = import.meta.glob("./assets/login-360-certificate.pdf", {
  eager: true, query: "?url", import: "default"
});
export const education = [
  { level: "HSC", years: "2020–2021", score: "82%", institution: "Annai Velankanni Matric Higher Secondary School", location: "Batlagundu, Tamil Nadu" },
  { level: "B.E. CSE", years: "2021–2025", score: "8.2", unit: "/10 CGPA", institution: "SBM College of Engineering and Technology", location: "Dindigul, Tamil Nadu" },
  { level: "UI/UX Designer", institution: "Login 360", location: "Chennai, Tamil Nadu",
    certificate: certificates["./assets/login-360-certificate.pdf"] ?? null }
];
export const projects = [
  {id:"aegis", name:"Aegis", category:"UI/UX", type:"Crisis response · Concept", theme:"aegis", desc:"A digital twin that makes emergency information easier to understand.", challenge:"During floods and fires, fragmented information can make it difficult for response teams to understand a changing situation.", approach:"Explore a unified crisis-response interface combining sensor data, location intelligence, drone imagery and a what-if flood scenario.", highlights:["Real-time incident overview","Location and sensor visualization","What-if flood scenario"], tools:"Figma · Research · Interaction design", featured:true},
  {id:"gobus",name:"Go Bus",category:"UI/UX",type:"Public transport · Concept",theme:"gobus",desc:"A clearer way to navigate everyday bus journeys.", challenge:"Daily commuters need more clarity about bus arrival times, stops, delays and travel passes.",approach:"Design a mobile-first journey planner around bus routes, arrival estimates, crowds, favourites and pass reminders.",highlights:["Route and stop discovery","Expected bus arrivals and crowd indicators","Pass and delay notifications"],tools:"Figma · Prototyping · Design system",featured:true},
  {id:"staymeal",name:"StayMeal",category:"UI/UX",type:"Student living · Concept",theme:"staymeal",desc:"Room discovery and everyday meal planning, together.",challenge:"Students and working residents may need to manage room availability, rent and hostel meal schedules in separate places.",approach:"Bring accommodation discovery, room details, weekly meal menus and reminders into a cohesive product experience.",highlights:["Room and availability discovery","Weekly food menu","Meal reminders"],tools:"Figma · User flows · UI design"},
  {id:"evolve",name:"Evolve",category:"UI/UX",type:"Productivity · Concept",theme:"evolve",desc:"A calmer workspace for different ways of focusing.",challenge:"Traditional productivity tools can be overwhelming for people with different attention and sensory needs.",approach:"Explore adaptable task structures, focus mode and clear interaction patterns for neurodiverse users.",highlights:["Focus mode","Flexible task views","Accessible visual hierarchy"],tools:"Figma · UX research · Prototyping"},
  {id:"poppy",name:"Poppy Shoppee",category:"Graphic",type:"Gift shop · Brand exploration",theme:"poppy",desc:"A playful, minimal identity for a gift shop.",challenge:"Create a friendly identity that can work across gifts, packaging and retail touchpoints.",approach:"Explore playful lowercase wordmarks and subtle gift-related visual cues.",highlights:["Wordmark exploration","Gift packaging direction","Brand colour studies"],tools:"Typography · Logo design · Branding"},
  {id:"motion",name:"Motion studies",category:"Motion",type:"Interaction · Practice",theme:"motion",desc:"Small interaction experiments that make interfaces feel natural.",challenge:"Communicate state changes and navigation without confusing the user.",approach:"Prototype transitions, feedback and component states in Figma.",highlights:["Micro-interactions","Transition studies","Component feedback"],tools:"Figma · Variables · Prototyping"},
  {id:"web",name:"Expense tracker",category:"Development",type:"Web app · Concept",theme:"web",desc:"A responsive personal finance dashboard concept.",challenge:"Make daily expenses, categories and budget status easy to review.",approach:"Translate a dashboard concept into a responsive web interaction with filters, categories and summaries.",highlights:["Budget overview","Category filters","Responsive layouts"],tools:"React · JavaScript · CSS"}
];
export const categories=["All","UI/UX","Graphic","Motion","Development"];
