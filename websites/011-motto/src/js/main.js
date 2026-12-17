import "../styles/base.css";
import "../styles/preloader.css";
import "../styles/hero.css";
import "../styles/studio.css";
import "../styles/philosophy.css";
import "../styles/collection.css";
import "../styles/process.css";
import "../styles/workshops.css";

import { initHero } from "./hero.js";
import { initPreloader } from "./preloader.js";
import { initStudioSection } from "./studio.js";
import { initPhilosophySection } from "./philosophy.js";
import { initCollectionSection } from "./collection.js";
import { initProcessSection } from "./process.js";
import { initWorkshopsSection } from "./workshops.js";

const hero = initHero();

initPreloader({
  onReveal: () => {
    hero?.play();
    initStudioSection();
    initPhilosophySection();
    initCollectionSection();
    initProcessSection();
    initWorkshopsSection();
  },
});
