// Skills configuration for Disha Jain's portfolio

export const skills = [
  { name: "C", icon: "c.png", category: "programming" },
  { name: "C++", icon: "cpp.png", category: "programming" },
  { name: "Java", icon: "java.png", category: "programming" },
  { name: "Python", icon: "python.png", category: "programming" },
  { name: "HTML", icon: "html.png", category: "web" },
  { name: "CSS", icon: "css.png", category: "web" },
  { name: "DBMS", icon: "database.png", category: "database" },
  { name: "Video Editing", icon: "video.png", category: "creative" },
  { name: "Content Creation", icon: "content.png", category: "creative" }
];

// Current texture mapping (using placeholder textures until custom icons are added)
// These map to the actual 3D objects in the house
export const skillTextureMap = {
  // Programming Languages (Mugs in Kitchen)
  "C++": "./Textures/ReactMugBaked.jpg",      // Placeholder - replace with cpp.png
  "Java": "./Textures/ThreejsMugBaked.jpg",   // Placeholder - replace with java.png
  "Python": "./Textures/SymfonyMugBaked.jpg", // Placeholder - replace with python.png
  "C": "./Textures/BlenderMugBaked.jpg",      // Placeholder - replace with c.png
  
  // Web Technologies & Creative (Soaps in Bathroom)
  "HTML": "./Textures/HtmlSoapBaked.jpg",           // Placeholder - replace with html.png
  "CSS": "./Textures/CssSoapBaked.jpg",             // Placeholder - replace with css.png
  "DBMS": "./Textures/PyhonSoapBaked.jpg",          // Placeholder - replace with database.png
  "Video Editing": "./Textures/JavascriptSoapBaked.jpg", // Placeholder - replace with video.png
};

// Get skills by category
export const getSkillsByCategory = (category) => {
  return skills.filter(skill => skill.category === category);
};

// Get all programming skills
export const programmingSkills = getSkillsByCategory('programming');

// Get all web skills
export const webSkills = getSkillsByCategory('web');

// Get all creative skills
export const creativeSkills = getSkillsByCategory('creative');

export default skills;
