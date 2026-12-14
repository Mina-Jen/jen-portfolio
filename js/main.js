import { profile } from "./data/profile.js?v=20261214c";
import { experience } from "./data/experience.js?v=20261214c";
import { projects } from "./data/projects.js?v=20261214c";
import { renderAll } from "./render.js?v=20261214c";
import { initTheme } from "./theme.js?v=20261214c";
import { initAnimations } from "./animations.js?v=20261214c";

document.documentElement.classList.add("js");
renderAll({ profile, experience, projects });
initTheme();
initAnimations();
