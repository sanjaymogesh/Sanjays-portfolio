// ALL EDITABLE CONTENT LIVES HERE. Empty strings = placeholder (rendered as "add link").
export const person = { name:"Sanjay V", role:"Software Developer", status:"OPEN TO ENTRY-LEVEL OPPORTUNITIES",
  email:"sanjayymogesh@gmail.com", phone:"6369499763", location:"Thimmavaram, Chengalpattu, Tamil Nadu, India",
  github:"", linkedin:"" };
export const nav = ["about","skills","projects","education","contact"];
export const profile = [["Degree","Bachelor of Technology in Information Technology"],["College","KCG College of Technology"],["Period","2023–2027"],["CGPA","7.36"]];
export const skills = [
  {label:"Frontend",items:["React","HTML","CSS","JavaScript","UI/UX"]},
  {label:"Application Development",items:["React Native"]},
  {label:"Programming",items:["Java","Python"]},
  {label:"Database",items:["SQL"]}];
export type Project = { n:string; title:string; subtitle?:string; role?:string; kind:"nav"|"waste"|"tank"; dark:boolean; category?:string;
  problem:string; solution:string; features:string[]; extra?:string[]; tech:string[]; github:string; demo:string };
export const projects: Project[] = [
 { n:"01", title:"Real-Time 2D Campus Navigation Application", kind:"nav", dark:false,
   problem:"Finding classrooms, labs and departments across a campus is confusing for new students and visitors.",
   solution:"An interactive campus navigation application that guides users along indoor and outdoor routes to facilities.",
   features:["Interactive campus map","Indoor and outdoor route guidance","Pathfinding and facility discovery"], tech:[], github:"", demo:"" },
 { n:"02", title:"Thooimai Thozhan", subtitle:"Smart Waste Collection Management System", kind:"waste", dark:true,
   problem:"Waste and unclean areas often go unreported or untracked, delaying cleanup.",
   solution:"A smart waste management application to report and track waste or unclean areas using photos and location.",
   features:["Waste and cleanliness reporting","Image and location-based complaint submission","Complaint monitoring and status updates"],
   extra:[], /* add AI-assisted classification, collection requests, collector coordination here ONLY where implemented */ tech:[], github:"", demo:"" },
 { n:"03", title:"IoT-Based Water Tank Automation System", subtitle:"Smart Water-Level Monitoring & Automation", role:"Team Leader",
   kind:"tank", dark:false, category:"IoT & Embedded Systems",
   problem:"Manual water-level monitoring can lead to tank overflow, water wastage, and delayed detection of leakage.",
   solution:"An IoT-based automation system using ESP32 and sensors to monitor tank levels, control the water pump automatically, and support remote monitoring.",
   features:["Real-time water-level monitoring using sensors","Automatic motor control to help prevent tank overflow","Leakage detection and remote monitoring","Reduced manual monitoring and avoidable water wastage"],
   tech:["ESP32","IoT","Sensors"], github:"", demo:"" },];
export const internship = { company:"Ree-tech Pvt. Ltd.", role:"Data Analyst Intern", dates:"", points:[] };
export const certs = [
 {issuer:"Great Learning",course:"Full Stack Developer",cat:"Development",link:""},
 {issuer:"Cisco",course:"AI Model, Data Science, Networking",cat:"AI / Data / Networking",link:""},
 {issuer:"NPTEL",course:"Cloud Computing",cat:"Cloud",link:""},
 {issuer:"Cisco",course:"Python Essentials 1",cat:"Programming",link:""},
 {issuer:"Cisco",course:"Python Essentials 2",cat:"Programming",link:""}];
export const education = { school:"KCG College of Technology", degree:"Bachelor of Technology — Information Technology", from:"2023", to:"2027", cgpa:"7.36" };
