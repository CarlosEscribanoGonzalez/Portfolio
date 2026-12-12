// @ts-check
/**
* @typedef {{ [K in keyof Templates]: {
*   template: K,
*   details?: { [F in Templates[K][number]]?: string | string[] }
* } }[keyof Templates]} TemplateDetails
*
* @typedef {{
*   id: string,
*   categories: {
*     academic: ("featured"|"master"|"internship"|"jams"|"degree"),
*     language: string,
*     type: ("game"|"app"|"graphics"|"simulation"|"other"),
*     date: string
*   },
*   featured?: boolean,
*   title: string,
*   subtitle: string,
*   folder?: string,
*   description: string,
*   links?: { label: string, url: string }[],
*   badge: string,
*   badgePosition?: "left" | "bottom-left" | "bottom"
* } & TemplateDetails} Project
*/

/** @type {Project[]} */
const projects = [
  { //MECHANOCCULT
    id: "mechanoccult",
    categories: {
      academic: "master",
      language: "C#",
      type: "game",
      date: "In active development"
    },
    featured: true,
    title: "Mechanoccult",
    subtitle: "Competitive 1v1 typing and deck-building game",
    description:
      `Mechanoccult is a competitive 1v1 first-person <b>typing game</b> with <b>deck-building</b> mechanics, in which
      players take on the role of cultists racing to summon their deity before their opponent. 
      <br><br> 
      The core gameplay blends the agility of typing games with the tactical depth of a deck-builder. 
      As players recite the <b>ritual</b> to summon their deity, every correct letter earns them <b>ink</b>, a resource they can 
      spend on casting strategic <b>spells</b> to protect themselves, disrupt their rival's typing or attack them in real time. 
      Every mistake, however, raises their <b>corruption</b> level. A match can be won either by completing the ritual first 
      or by making the opponent's corruption bar overflow, whether through spells or through their own typing mistakes.`,
    template: "Games",
      details: {
      Language: "English",
      Genre: "Competitive typing, Deck-builder",
      Status: "In active development",
      Platform: "Windows & Linux",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "Netcode for GameObjects",
      "Showcased At": "CyL Games Show 2026 (Zamora); Guerrilla Game Festival 2026 (Madrid); DEVOTION Game Fest 2026 (Valladolid)",
      "Team Size": "6",
      "My Role": "Game Designer, Gameplay/UI Programmer & Shader Artist"
    },
    links: [
      { label: "View on Itch.io", url: "https://typtyp-studios.itch.io/mechanoccult" }
    ],
    badge: "unity.png",
  },
  { //LA CACHARRERA
    id: "la-cacharrera",
    categories: {
      academic: "master",
      language: "C#",
      type: "game",
      date: "2026"
    },
    featured: true,
    title: "La Cacharrera",
    subtitle: "Telemarketer simulator with AI-powered NPCs",
    description:
      `La Cacharrera is a <b>telemarketer simulator</b> that puts players in the shoes of an online salesperson 
      who must call customers to sell products from the online store <i>LaCacharrera.es</i>. The player's main objective is to survive as many workdays
      as possible without going bankrupt due to insufficient sales or getting fired.
      <br><br>
      NPCs are <b>powered by generative AI</b> technologies and driven by personality algorithms, making each playthrough feel unique.
      This game is a demo built to showcase <i>Conversational NPCs</i>, a tool developed for Unity that gives any agent conversational 
      capabilities. There are plans to commercialize this tool on the Unity Asset Store in the near future.`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Simulation",
      "Release Date": "July 21, 2026",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
      Technologies: ["Whisper (STT)", "Gemini (LLM)", "ElevenLabs (TTS)"]
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/la-cacharrera" }
    ],
    badge: "unity.png",
  },
  { //PATTERNS
    id: "patterns",
    categories: {
      academic: "master",
      language: "C#",
      type: "game",
      date: "2026"
    },
    featured: true,
    title: "Patterns",
    subtitle: "Escape room built around software design patterns",
    description:
      `Patterns is an <b>escape room</b> built entirely around <b>software design patterns</b>, 
      every puzzle being a working implementation of the one it teaches.
      After completing all the puzzles, the player is shown a breakdown of the patterns: 
      how they work, why they matter, and an analogy that reframes them in a way they won't forget.
      <br><br>
      The deeper the player gets, the stranger those analogies start to feel. What begins as a 
      clean lesson in software architecture slowly curdles into something else entirely.`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Escape Room",
      "Release Date": "January 19, 2026",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/patterns" }
    ],
    badge: "unity.png",
  },
  { //ARTABLETOP
    id: "artabletop",
    categories: {
      academic: "degree",
      language: "C#",
      type: "app",
      date: "2025"
    },
    featured: true,
    title: "ARTabletop",
    subtitle: "Augmented reality app for creating and playing tabletop games",
    description:
      `ARTabletop is a lightweight Android app that lets users turn any surface into a game board using <b>augmented reality</b>. 
      Simply printing a few markers and using a phone’s camera can unlock endless possibilities. 
      <ul>
      <li><b>Custom tabletop games</b>:
      with ARTabletop’s built-in game editor, users can design their own games using images, text, 3D models, and customized settings. 
      No technical knowledge required.</li>
      <li><b>Sharing and editing</b>:
      users can share their creations with friends and download games created by others. Saved games can be 
      edited at any time or enjoyed as they are.</li>
      <li><b>Online and offline play</b>:
      games can be enjoyed anywhere, whether at home, with friends, or on the go, in both online and offline sessions.</li>
      </ul>`,
    template: "Apps",
    details: {
      Language: "English",
      "Release Date": "July 08, 2025",
      "Operating System": "Android",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "ARCore, AR Foundation",
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/artabletop" }
    ],
    badge: "unity.png",
  },
  { //RENDERING TECHNIQUES
    id: "rendering-techniques",
    categories: {
      academic: "master",
      language: "C++",
      type: "graphics",
      date: "2026"
    },
    featured: true,
    title: "Rendering Techniques",
    subtitle: "Real-time rendering techniques in Vulkan on a deferred pipeline",
    description:
      `Implementation of several core features commonly found in real-time rendering engines using C++ and the <b>Vulkan</b> graphics API. 
      These features were integrated into a <b>deferred rendering pipeline</b>, with a particular focus on <b>shadow generation</b>.
      Implemented features include:
      <ul>
      <li>Ambient occlusion</li>
      <li>Anti-aliasing</li>
      <li>Shadow mapping</li>
      <li>Real-time ray tracing</li>
      <li>Post-processing</li>
      <li>PBR materials</li>
      </ul>
      `,
    template: "Graphics",
    details: {
      "Graphics API": "Vulkan",
      "Programming Language": "C++",
      "Shading Language": "GLSL",
      "Date": "May 20, 2026",
      Technologies: ["GLFW", "GLM", "ImGUI"]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Rendering-Techniques" }
    ],
    badge: "c++.png",
  },
  { //RENDERING ENGINE
    id: "opengl-engine",
    categories: {
      academic: "master",
      language: "C++",
      type: "graphics",
      date: "2026"
    },
    featured: true,
    title: "Rendering Engine",
    subtitle: "Real-time rendering engine in OpenGL",
    description:
      `A custom real-time rendering engine built from scratch in C++ and <b>OpenGL</b>. 
      The engine runs a <b>deferred shading pipeline</b> with a forward-rendering fallback, 
      organizing scenes as hierarchical scene graphs with support for multiple cameras, both FPS-style and orbital. 
      VAOs and shader programs are cached and reused across objects that share them, avoiding redundant GPU state changes.
      <br><br>
      Lighting is <b>physically based</b>, implementing the full <i>Disney 2012 BRDF</i> alongside directional and spot lights with realistic distance 
      and window-function attenuation, complemented by other features such as bump mapping and distance fog.
      <br><br>
      On top of that, multiple <b>post-processing</b> effects can be easily configured and stacked: 
      bloom, depth-of-field, motion blur, Sobel, Gaussian blur...`,
    template: "Graphics",
    details: {
      "Graphics API": "OpenGL",
      "Programming Language": "C++",
      "Shading Language": "GLSL",
      "Date": "January 01, 2026",
      Technologies: ["GLUT", "GLEW", "GLM", "ImGUI"]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Rendering-Engine" }
    ],
    badge: "c++.png",
  },

  //MASTER
  { //GRAPHICS PIPELINE IN UNITY
    id: "graphics-pipeline",
    categories: {
      academic: "master",
      language: "C#",
      type: "graphics",
      date: "2026"
    },
    title: "Graphics Pipeline Stages",
    subtitle: "Geometry, tessellation and compute shaders in Unity",
    description:
      `Unity project (Built-in Render Pipeline) built to explore the different stages of the graphics pipeline in <b>HLSL</b>, 
      with special emphasis on <b>geometry</b>, <b>tessellation</b> and <b>compute shaders</b>. The result is an interactive sunset island 
      with the following features:
      <ul>
      <li>Billboard entities with movement controlled via compute shaders</li>
      <li>Ocean with adaptive tessellation, animated via a displacement map</li>
      <li>Procedural grass, created using geometry and tessellation shaders</li>
      <li>Interactive puddle, simulated in real time solving the 2D wave equation</li>
      </ul>`,
    template: "Graphics",
    details: {
      "Programming Language": "C#",
      "Shading Language": "HLSL",
      "Date": "May 24, 2026",
      Technologies: "Unity",
      "Team Size": "2",
      "My Role": "Sole Programmer"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Graphics-Pipeline-Stages" }
    ],
    badge: "unity.png",
  },
  { //CLOTH SIMULATION
    id: "cloth-simulation",
    categories: {
      academic: "master",
      language: "C#",
      type: "simulation",
      date: "2026"
    },
    title: "Mass-Spring Systems & Cloth Simulation",
    subtitle: "Physically based simulation of mass-spring systems and cloth in Unity",
    description:
      `Physically based simulation of mass-spring systems in Unity, from simple node and spring setups to full cloth built 
      from triangle meshes. It implements several <b>explicit and implicit integration methods</b> on top of a common multidimensional 
      state formulation, so their stability and behavior can be compared directly:
      <ul>
      <li>Explicit Euler</li>
      <li>Symplectic Euler</li>
      <li>Midpoint</li>
      <li>Verlet</li>
      <li>Implicit Euler</li>
      </ul>`,
    template: "Software",
    details: {
      "Programming Language": "C#",
      "Date": "February 11, 2026",
      Technologies: ["Unity", "Math.NET Numerics"]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Mass-Spring-Systems-and-Cloth-Simulation" }
    ],
    badge: "unity.png",
  },
  { //ARTICULATED RB
    id: "articulated-rb",
    categories: {
      academic: "master",
      language: "C#",
      type: "simulation",
      date: "2026"
    },
    title: "Articulated Rigid Bodies",
    subtitle: "Simulation of articulated rigid bodies with point constraints in Unity",
    description:
      `Simulation of articulated rigid bodies in Unity, where rigid bodies are connected through <b>point constraints</b>. 
      The project implements three different ways of integrating and solving the dynamics, making it possible to compare how 
      each one handles constraints in terms of stability and behavior.
      <ul>
      <li>Symplectic Euler with weak constraints</li>
      <li>Symplectic Euler with strong constraints</li>
      <li>Implicit Euler with weak constraints</li>
      </ul>`,
    template: "Software",
    details: {
      "Programming Language": "C#",
      "Date": "March 02, 2026",
      Technologies: ["Unity", "Math.NET Numerics"]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Articulated-Rigid-Bodies" }
    ],
    badge: "unity.png",
  },
  { //PATH TRACER
    id: "path-tracer",
    categories: {
      academic: "master",
      language: "C++",
      type: "graphics",
      date: "2026"
    },
    title: "Nori Path Tracer",
    subtitle: "Path tracing techniques in C++ with Nori",
    description:
      `CPU path tracer developed in C++ on top of the Nori educational rendering framework, implementing and studying 
      <b>Monte Carlo</b> techniques for physically based rendering and global illumination. The project was developed incrementally, 
      from sampling and direct lighting to a full path tracer with next-event estimation, 
      multiple importance sampling and microfacet materials.`,
    template: "Graphics",
    details: {
      "Programming Language": "C++",
      "Date": "March 24, 2026",
      Technologies: "Nori",
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Nori-Path-Tracer" }
    ],
    badge: "c++.png",
  },
  { //FLUID SIMULATION
    id: "fluid-simulation",
    categories: {
      academic: "master",
      language: "C++",
      type: "simulation",
      date: "2026"
    },
    title: "Eulerian Fluid Simulation",
    subtitle: "2D simulation of an Eulerian fluid (gas) in C++",
    description:
      `Implementation of a 2D Eulerian fluid simulator that solves the incompressible <b>Navier-Stokes</b> equations on a staggered (MAC) grid, 
      written in C++. Each time step handles the terms of the equations one at a time: advection, external forces, viscosity and a 
      pressure projection that makes the fluid incompressible. Colored ink is advected along the fluid to visualize the flow.`,
    template: "Software",
    details: {
      "Programming Language": "C++",
      "Date": "March 29, 2026",
      Technologies: "PCG Solver"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Eulerian-Fluid-Simulation" }
    ],
    badge: "c++.png",
  },
  { //ALGORITHMS WITH MESHES
    id: "algorithms-meshes",
    categories: {
      academic: "master",
      language: "C++",
      type: "other",
      date: "2025"
    },
    title: "Algorithms with Meshes",
    subtitle: "Triangle mesh structures and algorithms in C++",
    description:
      `Collection of algorithms with triangle meshes, written in C++ and organized as four Visual Studio projects. 
      They cover mesh statistics, boundary detection with distance fields, and UV parameterization using barycentric mapping,
      using Eigen for both dense and sparse linear algebra.`,
    template: "Software",
    details: {
      "Programming Language": "C++",
      "Date": "October 22, 2025",
      Technologies: "Eigen"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Algorithms-with-meshes" }
    ],
    badge: "c++.png",
  },
  { //TRACKING AND STEREOSCOPY
    id: "tracking-stereoscopy",
    categories: {
      academic: "master",
      language: "C++",
      type: "other",
      date: "2025"
    },
    title: "Tracking & Stereoscopy",
    subtitle: "Marker-based tracking and stereoscopic rendering in C++ with ArUco",
    description:
      `<b>Marker-based tracking</b> and <b>stereoscopic rendering</b> project written in C++ with OpenGL, OpenCV and ArUco. 
      ArUco markers are detected by the webcam and tracked to control the position and rotation of the virtual camera. 
      <br><br>
      The scene can be rendered in stereo using two different methods, <i>toe-in</i> and <i>off-axis</i>, with red/blue anaglyph filters.`,
    template: "Software",
    details: {
      "Programming Language": "C++",
      "Date": "November 30, 2025",
      Technologies: ["OpenCV", "ArUco", "OpenGL"]
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Tracking-and-Stereoscopy" }
    ],
    badge: "c++.png",
  },
  { //BOX FILTERING
    id: "box-filtering",
    categories: {
      academic: "master",
      language: "C++",
      type: "graphics",
      date: "2026"
    },
    title: "Parallel Box-Filtering",
    subtitle: "GPU image filtering in C++ with CUDA",
    description:
      `GPU image filtering project written in <b>CUDA</b>. It applies convolution filters to images and chains several kernels to build a 
      complete Canny Edge Detector, with support for individual filters. This project was also used to explore how techniques such as constant memory, 
      shared memory and block size affect performance.`,
    template: "Graphics",
    details: {
      "Programming Language": "C++",
      "Date": "April 27, 2026",
      Technologies: "CUDA"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Parallel-Box-Filtering" }
    ],
    badge: "cuda.png",
  },
  { //TONEMAPPING 
    id: "tonemapping-cuda",
    categories: {
      academic: "master",
      language: "C++",
      type: "graphics",
      date: "2026"
    },
    title: "Parallel Tone Mapping",
    subtitle: "GPU-based HDR tone mapping in C++ with CUDA",
    description:
      `GPU implementation of the histogram-based stage of HDR tone mapping, written with <b>CUDA</b>. 
      Given the log-luminance of an image, it computes the cumulative distribution function (CDF) used to remap luminance values.`,
    template: "Graphics",
    details: {
      "Programming Language": "C++",
      "Date": "April 13, 2026",
      Technologies: "CUDA"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Parallel-Tone-Mapping" }
    ],
    badge: "cuda.png",
  },
  { //WARPING AND MORPHING
    id: "warping-morphing",
    categories: {
      academic: "master",
      language: "MATLAB",
      type: "other",
      date: "2025"
    },
    title: "Warping & Morphing",
    subtitle: "Image warping and morphing in MATLAB",
    description:
      `Three MATLAB scripts written to understand the fundamentals of image warping. Each script implements a different technique, 
      making it possible to compare their behavior and see why some approaches work better than others.
      <ul>
      <li>Forward warping</li>
      <li>Backward warping</li>
      <li>Morphing (applying backward warping)</li>
      </ul>`,
    template: "Software",
    details: {
      "Programming Language": "MATLAB",
      "Date": "December 02, 2025",
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Warping-and-Morphing" }
    ],
    badge: "matlab.png",
  },
  { //INVERSE KINEMATICS
    id: "inverse-kinematics",
    categories: {
      academic: "master",
      language: "MATLAB",
      type: "other",
      date: "2025"
    },
    title: "Inverse Kinematics",
    subtitle: "Inverse kinematics on a 2D articulated arm in MATLAB",
    description:
      `Inverse kinematics (IK) implementation on a 2D articulated arm, written in MATLAB. 
      The goal is for the end effector of the arm to reach a random target position, different on every execution.
      It uses a numerically computed Jacobian and its pseudoinverse to update the joint angles in 
      small incremental steps until the target is reached.`,
    template: "Software",
    details: {
      "Programming Language": "MATLAB",
      "Date": "December 18, 2025",
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Inverse-Kinematics" }
    ],
    badge: "matlab.png",
  },
  { //EMOJI CLASSIFIER
    id: "emoji-classifier",
    categories: {
      academic: "master",
      language: "Python",
      type: "other",
      date: "2025"
    },
    title: "Emoji Classifier",
    subtitle: "Emoji classification with a convolutional neural network in Python",
    description:
      `<b>Convolutional neural network</b> built with PyTorch to classify emoji images into five categories: airplanes, birds, boats, rabbits 
      and felines. The dataset is small and the final test set is private, so the focus of the project is on reducing overfitting and 
      training a network that generalizes rather than memorizes.
      <br><br>
      The results obtained were satisfactory, reaching 0.1 validation loss and 95% accuracy in its best runs.`,
    template: "Software",
    details: {
      "Programming Language": "Python",
      "Date": "November 25, 2025",
      Technologies: "PyTorch"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Emoji-Classifier" }
    ],
    badge: "python.png",
  },

  //INTERNSHIP
{ //DAYDEAD
    id: "daydead",
    categories: {
      academic: "internship",
      language: "C#",
      type: "game",
      date: "2025"
    },
    title: "Detective of the Dead",
    subtitle: "Detective game set in the Mexican afterworld",
    description:
      `Detective of the Dead is a <b>mystery and detective narrative adventure</b> set in the Mexican 
      afterlife, where the player takes the role of Alejandro: a dead detective who must 
      <b>save the Day of the Dead</b> while searching for his killers. 
      <br><br>
      During the day, the player prepares tacos for the suspects: the better the cooking, 
      the more they reveal. At night, the investigation continues through puzzles, with the player being
      able to <b>alternate between Alejandro and Xolo</b>, his magical dog, to solve them.
      <br><br>
      I worked on this project as part of a <b>curricular internship</b> during the fourth year of 
      my bachelor's degree. The opportunity arose at Indie Dev Day 2024, where I met <b>Actrio Studio</b>'s
      CEO while presenting a game jam project. The <b>300 hours</b> of the internship were completed remotely.`,
    template: "Internship",
    details: {
      Studio: "Actrio Studio (Germany)",
      Language: "English",
      Genre: "Mystery & Detective, Narrative Adventure",
      "Internship Time": "February 1, 2025 — April 15, 2025 (300 hours)",
      Platform: "PC, Nintendo Switch",
      Engine: "Unity",
      "Programming Language": "C#",
      "Team Size": "7",
      "My Role": "Gameplay, Graphics & Tools Programmer",
      Technologies: "Adventure Creator, Amplify Shader Editor"
    },
    links: [
      { label: "View on Steam", url: "https://store.steampowered.com/app/3084040/Detective_of_the_Dead/" }
    ],
    badge: "unity.png",
  },

  //JAMS:
  { //THE OTHER SIDE
    id: "the-other-side",
    categories: {
      academic: "jams",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "The Other Side",
    subtitle: "Horror game where sound is the only way to navigate",
    description:
      `The Other Side is a <b>horror</b> and <b>suspense</b> game in which the player must solve puzzles by alternating between 
      reality and <i>The Other Side</i>: a dark realm where <b>sound is the only way to navigate</b>.
      <br><br>
      However, sound comes at a cost: unseen threats lurking in this realm can hear the player, 
      making every movement a risk. The player must carefully balance the need to make noise to 
      find their way with the danger of attracting unwanted attention.`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Horror, Suspense",
      "Release Date": "October 27, 2024",
      "Jam Duration": "20 days",
      "Ranking Obtained": "Third",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/the-other-side" }
    ],
    badge: "unity.png",
  },
  { //REGRETS & COMPLAINTS
    id: "regrets-and-complaints",
    categories: {
      academic: "jams",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "Regrets & Complaints",
    subtitle: "Narrative game about life, time, regrets and complaints",
    description:
      `Regrets & Complaints is a purely <b>narrative experience</b> that explores the <b>relentless passage of time</b>, 
      depicting how different characters grow, age, and eventually die amid regrets and complaints. 
      It emphasizes storytelling and character development within the constraints of time.`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Narrative Adventure",
      "Release Date": "March 23, 2024",
      "Jam Duration": "15 days",
      "Ranking Obtained": "Second",
      "Showcased At": "Indie Dev Day 2024 (Barcelona)",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
      "Team Size": "5",
      "My Role": "Lead Programmer & Lead Narrative Designer"
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/regrets-n-complaints" }
    ],
    badge: "unity.png",
  },
  { //KUKO
    id: "kuko",
    categories: {
      academic: "jams",
      language: "C#",
      type: "game",
      date: "2022"
    },
    title: "Kuko",
    subtitle: "2D pixel art platformer, first project in Unity",
    description:
      `Kuko is a 2D pixel art <b>platformer</b> where the player controls a baby dragon lost in a cave inhabited 
      by evil humans who want to hunt him down.
      <br><br>
      This game is my first project in Unity, which allowed me to learn the engine's most basic aspects on my own.`,
    template: "Games",
    details: {
      Language: "English",
      Genre: "Platformer",
      "Release Date": "October 18, 2022",
      "Jam Duration": "18 days",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
      "Team Size": "4",
      "My Role": "Lead Programmer"
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/kuko" }
    ],
    badge: "unity.png",
  },
  { //JULIAN
    id: "julian",
    categories: {
      academic: "jams",
      language: "AGS Script",
      type: "game",
      date: "2022"
    },
    title: "Julián.",
    subtitle: "Graphic adventure, first game and game jam entry",
    description:
      `Julián is a young man notable for his lack of a sense of danger and his passion for Real Betis football club, who is kidnapped
      just before a Real Madrid vs. Betis match. To escape, he is forced to complete a series of challenges governed by three rules.
      <br><br>
      Will he manage to break free and make it back in time for the game?`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Graphic Adventure",
      "Release Date": "February 08, 2022",
      "Jam Duration": "3 days",
      Platform: "Windows",
      Engine: "Adventure Game Studio",
      "Team Size": "5",
      "My Role": "Lead Programmer & Lead Narrative Designer"
    },
    links: [
      { label: "View on Itch.io", url: "https://guajiro0.itch.io/julian" }
    ],
    badge: "ags.png",
  },

  //DEGREE
  { //KOCUBE
    id: "kocube",
    categories: {
      academic: "degree",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "KO Cube",
    subtitle: "Top-down 3v3 multiplayer hero shooter",
    description:
      `KO Cube is a competitive 3v3 <b>hero shooter</b> where players battle across three game modes: 
      <i>Hotzone</i>, <i>Team Deathmatch</i>, and <i>Capture the Flag</i>, with two different maps for each mode. 
      <br><br>
      The game features six unique characters, each with a passive ability, basic attack and an ultimate ability. Characters are divided into three 
      playstyles: Tank, DPS, and Healer, with three different skins per character available for purchase in the store.`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Hero Shooter",
      "Release Date": "December 12, 2024",
      Platform: "Web (PC & Mobile)",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "Netcode for GameObjects", 
      "Team Size": "5",
      "My Role": "Lead Programmer & Narrative Designer"
    },
    links: [
      { label: "Play on Itch.io", url: "https://flatwall-games.itch.io/kocube" }
    ],
    badge: "unity.png",
  },
  { //INDIE STUDIO 
    id: "indie-studio",
    categories: {
      academic: "degree",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "Indie Studio Simulator",
    subtitle: "Living colony simulation using FSMs, Behavior Trees and Utility Systems",
    description:
      `Indie Studio Simulator is a <b>simulation</b> of an indie game development studio designed as a living colony, where 
      different agents interact with each other to create a dynamic environment. 
      <br><br>
      The project focuses on implementing AI systems capable of generating autonomous behaviors and emergent situations using
      <b>Finite State Machines</b>, <b>Behavior Trees</b> and <b>Utility Systems</b>.`,
    template: "Games",
    details: {
      Language: "English",
      Genre: "Simulation",
      "Release Date": "December 18, 2024",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
      "Team Size": "5",
      "My Role": "Programmer & Technical Artist (shaders & VFX)"
    },
    links: [
      { label: "View on Itch.io", url: "https://flatwall-games.itch.io/indie-studio-simulator" }
    ],
    badge: "unity.png",
  },
  { //CUESTION DE PINOS
    id: "cuestion-de-pinos",
    categories: {
      academic: "degree",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "Cuestión de Piños",
    subtitle: "Multi-perspective narrative game in virtual reality",
    description:
      `Cuestión de Piños is a <b>multi-perspective VR game</b> following the handsome but self-conscious Mario Trespiños in his search for love. 
      His story can be discovered across three chapters, each played through a different character's eyes.
      <br><br> 
      The player's choices shape the plot and lead to multiple endings. Will Mario find love, or a cold and cruel fate?`,
    template: "Games",
    details: {
      Language: "Spanish",
      Genre: "Virtual Reality, Interactive Story",
      "Release Date": "May 23, 2024",
      Platform: "Windows (VR)",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "XR Interaction Toolkit"
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/cuestin-de-pinos" }
    ],
    badge: "unity.png",
  },
  { //SKYLINE
    id: "skyline-express",
    categories: {
      academic: "degree",
      language: "C#",
      type: "game",
      date: "2025"
    },
    title: "Skyline Express",
    subtitle: "Endless runner for Android with AR features",
    description:
      `Skyline Express: Totally Accurate And Reliable Flying Train Service Simulator is an <b>endless runner</b> for Android in which players control
      a flying train. The main objective is to fly endlessly through the sky while dodging obstacles and collecting coal coins,
      which can be used to buy skins. 
      <br><br>
      The game features three different game modes: <i>Gyro Mode</i>, in which the train is controlled using the phone's gyroscope, 
      <i>Head Mode</i>, in which players control the train by tilting their head (via <b>face tracking</b>), and <i>Machinist Mode</i>,
      which sets the camera to the machinist's point of view and adds vertical movement (also via the gyroscope).`,
    template: "Games",
    details: {
      Language: "English",
      Genre: "Endless Runner",
      "Release Date": "January 20, 2025",
      Platform: "Android",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "ARCore, AR Foundation",
      "Team Size": "6",
      "My Role": "Programmer, Technical Artist (shaders) & AR Integration"
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/skyline-express-totally-accurate-and-reliable-flying-train-service-simulator" }
    ],
    badge: "unity.png",
  },
  { //MISSILE RALLY
    id: "missile-rally",
    categories: {
      academic: "degree",
      language: "C#",
      type: "game",
      date: "2024"
    },
    title: "Missile Rally",
    subtitle: "Multiplayer racing game for up to four players",
    description:
      `Missile Rally is a <b>multiplayer racing game</b> for up to 4 players where players can create a lobby,
      invite their friends and fight for first place over a number of laps. 
      <br><br>
      It is my first multiplayer project in Unity,
      built with the Netcode for GameObjects framework and Unity Relay, using a listen server architecture.`,
    template: "Games",
    details: {
      Language: "English",
      Genre: "Racing",
      "Release Date": "May 13, 2024",
      Platform: "Windows",
      Engine: "Unity",
      "Programming Language": "C#",
      Frameworks: "Netcode for GameObjects"
    },
    links: [
      { label: "View on Itch.io", url: "https://karesito.itch.io/missile-rally" }
    ],
    badge: "unity.png",
  },
  { //PATHFINDING
    id: "pathfinding",
    categories: {
      academic: "degree",
      language: "C#",
      type: "other",
      date: "2023"
    },
    title: "Pathfinding & Reinforcement Learning",
    subtitle: "Q-Learning, A* and Horizon Search in Unity",
    description:
      `Unity project featuring two AI implementations:
      <ul>
      <li><b>Reinforcement learning with Q-Learning</b>: a pre-trained agent avoids being caught by an NPC that chases him</li>
      <li><b>Pathfinding with A* and a Horizon Search</b>: an agent navigates a maze to catch enemies before reaching the exit.</li>
      </ul>`,
    template: "Software",
    details: {
      "Programming Language": "C#",
      "Date": "December 19, 2023",
      Technologies: "Unity"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Pathfinding-and-Reinforcement-Learning" }
    ],
    badge: "unity.png",
  },
  { //TINPCT
    id: "tinpct",
    categories: {
      academic: "degree",
      language: "JavaScript",
      type: "game",
      date: "2023"
    },
    title: "Trouble in NPC Town",
    subtitle: "Asymmetric two-player online browser game with Phaser",
    description:
      `Trouble in NPC Town is a two-player <b>hide-and-seek</b> browser game made with Phaser, where one player pretends to be an NPC and the other has to find and shoot them. 
      The game uses a Spring Boot server with a <b>REST API</b> for user accounts and <b>WebSockets</b> for the real-time game logic.`,
    template: "Games",
    details: {
      "Language": "English",
      "Genre": "Hide-and-seek",
      "Programming Language": "JavaScript, Java",
      "Release Date": "December 24, 2023",
      Platform: "Web (PC)",
      Frameworks: "Phaser, Spring Boot",
      "Team Size": "4",
      "My Role": "Lead Programmer"
    },
    links: [
      { label: "View on GitHub (online version)", url: "https://github.com/CarlosEscribanoGonzalez/Trouble-in-NPC-Town" },
      { label: "Play on Itch.io (offline version)", url: "https://karesito.itch.io/trouble-in-npc-town" }
    ],
    badge: "phaser.png",
  },
  { //GAME OF LIFE
    id: "gameoflife",
    categories: {
      academic: "degree",
      language: "JavaScript",
      type: "other",
      date: "2022"
    },
    title: "Game of Life",
    subtitle: "Conway's Game of Life in JavaScript",
    description:
      `Interactive implementation of John Conway's <i>Game of Life</i> in JavaScript, drawn on an HTML canvas. The world is a square 
      grid of cells that live or die in each step according to the number of living neighbors they have.`,
    template: "Software",
    details: {
      "Programming Language": "JavaScript",
      "Date": "December 03, 2022",
      Technologies: "HTML5"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Game-Of-Life" }
    ],
    badge: "javascript.png",
  },
  { //SPACE INVADERS
    id: "space-invaders",
    categories: {
      academic: "degree",
      language: "C++",
      type: "game",
      date: "2022"
    },
    title: "Space Invaders in Custom Game Engine",
    subtitle: "Space Invaders on a custom game engine in C++",
    description:
      `A very small and simple game engine written in C++ with OpenGL and GLUT, used to build a simplified 
      custom implementation of <i>Space Invaders</i>. The engine provides a scene system, an .obj model loader and a 
      fixed-timestep game loop, while the game itself is implemented as a set of scripts that use the engine.`,
    template: "Games",
    details: {
      "Language": "English",
      "Genre": "Shoot 'em up",
      "Programming Language": "C++",
      "Release Date": "November 23, 2022",
      "Platform": "PC",
      Engine: "Custom engine (C++)",
      Technologies: ["OpenGL", "GLUT", "GLEW"],
      "Team Size": "2"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Space-Invaders-in-Custom-Game-Engine" }
    ],
    badge: "c++.png",
  },
  { //ARKANOID
    id: "arkanoid",
    categories: {
      academic: "degree",
      language: "Assembly",
      type: "game",
      date: "2023"
    },
    title: "Arkanoid in Assembly",
    subtitle: "Simplified Arkanoid clone in MIPS assembly",
    description:
      `Simplified <i>Arkanoid</i> clone written in MIPS assembly for the MARS 4.5 simulator. The game is drawn on the <i>Bitmap 
      Display</i> and controlled through the <i>Keyboard and Display MMIO Simulator</i>.`,
    template: "Games",
    details: {
      "Genre": "Arcade",
      "Programming Language": "Assembly",
      "Release Date": "May 23, 2023",
      Platform: "PC",
      Technologies: "MARS 4.5 (MIPS simulator)"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Arkanoid-in-Assembly" }
    ],
    badge: "assembly.png",
  },
  { //BINGO
    id: "bingo",
    categories: {
      academic: "degree",
      language: "Java",
      type: "other",
      date: "2022"
    },
    title: "Bingo Simulator",
    subtitle: "Bingo simulator with data structures built from scratch in Java",
    description:
      `This bingo simulator was developed in Java for a first-year data structures course, with all its <b>data structures implemented from scratch</b>, 
      without relying on built-in collection classes or external packages, which are then used to simulate complete bingo games for 2 to 4 players.
      Developed data structures include:
      <ul>
      <li>List</li>
      <li>Linked List</li>
      <li>Sorted Linked List</li>
      <li>Set</li>
      </ul>`,
    template: "Software",
    details: {
      "Programming Language": "Java",
      "Date": "June 15, 2022",
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Bingo-Simulator" }
    ],
    badge: "java.png",
  },
  { //PROCESSING
    id: "processing",
    categories: {
      academic: "degree",
      language: "Processing",
      type: "simulation",
      date: "2021"
    },
    title: "Physics Simulations",
    subtitle: "Collection of physics simulations in Processing",
    description:
      `Collection of physics simulations for the course Physics in Video Games, implemented in Processing (Java mode). 
      Each sketch focuses on a different family of techniques: numerical integration, mass-spring systems, 
      penalty-based contact and impulse-based rigid body collisions.`,
    template: "Software",
    details: {
      "Programming Language": "Processing",
      "Date": "December 12, 2021",
      Technologies: "Processing 4.5"
    },
    links: [
      { label: "View on GitHub", url: "https://github.com/CarlosEscribanoGonzalez/Physics-Simulations" }
    ],
    badge: "processing.png",
  },
];