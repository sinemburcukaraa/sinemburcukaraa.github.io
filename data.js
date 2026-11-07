// Site içeriği — yeni proje eklemek / metin değiştirmek için sadece bu dosyayı düzenle.
// NOT: "genre" alanları proje isimlerinden tahmin edildi, lütfen kontrol et.

window.PORTFOLIO = {
  name: "Sinem Burcu Kara",
  role: "Unity Game Developer",
  email: "sinemburcukara01@gmail.com",
  // CV download: put the PDF in assets/ and write its path here, e.g. "assets/Sinem-Burcu-Kara-CV.pdf".
  // While this is empty, the "Download CV" buttons stay hidden.
  cv: "",

  bio: [
    "Computer Engineering graduate and Unity game developer. I build 2D and 3D games in Unity with C#, with a focus on clean, maintainable code and runtime performance.",
    "I love working on game mechanics, building systems that stay organised as a project grows, and turning rough ideas into something you can actually play.",
  ],

  stats: [
    { value: "5", label: "Years in Unity" },
    { value: "18", label: "Games built" },
    { value: "3", label: "Studios" },
  ],

  abilities: [
    { icon: "🎮", name: "Unity 2D & 3D", desc: "Gameplay, physics, UI, and scene setup for mobile and PC." },
    { icon: "⌨️", name: "C# Architecture", desc: "OOP, scripting patterns, and code that stays readable." },
    { icon: "⚡", name: "Optimization", desc: "Profiling, finding bottlenecks, and fixing them." },
    { icon: "🧩", name: "Game Systems", desc: "Grid, match, level, and progression systems." },
    { icon: "🛠️", name: "Editor Tooling", desc: "Custom tools that speed up the team." },
    { icon: "🌿", name: "Git & Teamwork", desc: "Version control, refactors, QA, and publishing." },
  ],

  // Inventory under Abilities: icon is a key in icons.js (or img for a picture logo), main: true gives the gold "main gear" frame
  inventory: [
    { icon: "unity", name: "Unity", color: "#ffffff", main: true, tip: "5 years · 18 games built" },
    { icon: "csharp", name: "C#", color: "#b07ae0", main: true, tip: "My main language for gameplay code" },
    { icon: "github", name: "GitHub", color: "#ffffff", main: true, tip: "Version control and repos for every project" },
    { icon: "python", name: "Python", color: "#ffd43b", tip: "Data analysis projects" },
    { icon: "blender", name: "Blender", color: "#e87d0d", tip: "Learning 3D for my games" },
    { icon: "aseprite", name: "Aseprite", color: "#a3a3ff", tip: "Pixel art and sprites" },
    { icon: "photoshop", name: "Photoshop", color: "#31a8ff", tip: "UI, sprites and visuals" },
    { icon: "miro", name: "Miro", color: "#ffd02f", tip: "Game design boards and planning" },
    { icon: "notion", name: "Notion", color: "#ffffff", tip: "Docs, tasks and dev notes" },
    { img: "assets/tools/procreate.png", name: "Procreate", tip: "Drawing sketches and game art" },
    { icon: "canva", name: "Canva", color: "#00c4cc", tip: "Thumbnails and social media visuals" },
    { icon: "capcut", name: "CapCut", color: "#ffffff", tip: "Editing my TikToks and Reels" },
    { icon: "claude", name: "Claude", color: "#d97757", tip: "AI-assisted coding" },
    { icon: "chatgpt", name: "ChatGPT", color: "#ffffff", tip: "Ideas, research and debugging help" },
  ],


  links: [
    { icon: "mail", label: "Email", href: "mailto:sinemburcukara01@gmail.com", id: "email" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sinem-burcu-kara-b5654720a/" },
    { icon: "github", label: "GitHub", href: "https://github.com/sinemburcukaraa" },
  ],

  // Content creator section. Update the numbers here as the accounts grow.
  social: {
    lead: "When I'm not building games, I'm sharing the journey: dev vlogs, game jams, daily life and AR effects for 25K+ followers.",
    stats: [
      { value: 25000, suffix: "+", label: "Total followers" },
      { value: 1000000, suffix: "+", label: "Views on my top reel" },
      { value: 113000, suffix: "", label: "Likes on TikTok" },
      { value: 137, suffix: "", label: "Posts on Instagram" },
    ],
    channels: [
      { name: "Instagram", cls: "ig", icon: "instagram", handle: "@codeburcu", href: "https://www.instagram.com/codeburcu/", count: "18K followers", extra: "137 posts" },
      { name: "TikTok", cls: "tt", icon: "tiktok", handle: "@codeburcu", href: "https://www.tiktok.com/@codeburcu", count: "7.4K followers", extra: "113K likes" },
      { name: "YouTube", cls: "yt", icon: "youtube", handle: "@SinemBurcuKara", href: "https://www.youtube.com/@sinemburcukara", count: "102 subscribers", extra: "10 videos" },
    ],
    // YouTube videos play right on the page (id = the part after "watch?v=")
    youtube: [
      { id: "x19kyH1MRjA", title: "We made a game in 48 hours · Global Game Jam 2026 vlog", views: 963, length: "15:03" },
      { id: "yHGSW9jWfow", title: "A game developer's story · intro & setup tour", views: 372, length: "2:20" },
    ],
    // Short videos, grouped by platform. They play on the site (reels/), covers live in covers/.
    shorts: {
      TikTok: [
        { href: "https://www.tiktok.com/@codeburcu/video/7403331277534874887", video: "reels/tt-7403331277534874887.mp4", cover: "covers/7403331277534874887.jpg", caption: "Small steps will bring big success ✨", views: 777300 },
        { href: "https://www.tiktok.com/@codeburcu/video/7606735968401427730", video: "reels/tt-7606735968401427730.mp4", cover: "covers/7606735968401427730.jpg", caption: "My daily workflow with the Keychron M5", views: 1589 },
        { href: "https://www.tiktok.com/@codeburcu/video/7675054440281296146", video: "reels/tt-7675054440281296146.mp4", cover: "covers/7675054440281296146.jpg", caption: "A cozy evening spent coding and learning", views: 794 },
        { href: "https://www.tiktok.com/@codeburcu/video/7701441499296288018", video: "reels/tt-7701441499296288018.mp4", cover: "covers/7701441499296288018.jpg", caption: "Doing things just because I like them 🎨🎮", views: 249 },
      ],
      Instagram: [
        { href: "https://www.instagram.com/reel/DDFUMdmNpEh/", video: "reels/ig-DDFUMdmNpEh.mp4", cover: "covers/ig-DDFUMdmNpEh.jpg", caption: "POV: you decided to watch something while working", views: 1000000 },
        { href: "https://www.instagram.com/reel/DBB76tRgCxu/", video: "reels/ig-DBB76tRgCxu.mp4", cover: "covers/ig-DBB76tRgCxu.jpg", caption: "I'm Burcu, 24, and I decided to make my own game", views: 28100 },
        { href: "https://www.instagram.com/reel/Ddtw71htvhL/", video: "reels/ig-Ddtw71htvhL.mp4", cover: "covers/ig-Ddtw71htvhL.jpg", caption: "Dev Talk with Burcu", views: 11700 },
        { href: "https://www.instagram.com/reel/DcghDL0t7WS/", video: "reels/ig-DcghDL0t7WS.mp4", cover: "covers/ig-DcghDL0t7WS.jpg", caption: "Learning 3D for my game #1", views: 10100, pos: "30%" },
      ],
    },
  },

  quests: [
    {
      icon: "⚔️",
      logo: "assets/logos/rohan2.png",
      title: "Rohan2 Global",
      subtitle: "Game Developer · Full-time · Ankara",
      time: "Mar 2026 — Aug 2026",
      objectives: [
        "Developed features for an online multiplayer (MMO) game",
        "Worked with cross-functional teams on bug tracking, QA, and regular release cycles",
        "Improved game stability, performance, and the overall player experience",
      ],
    },
    {
      icon: "🏢",
      logo: "assets/logos/udo.png",
      title: "Udo Games",
      subtitle: "Game Developer Intern · Ankara",
      time: "Jul 2023 — Aug 2023",
      objectives: [
        "Applied clean code principles to make the codebase easier to read and maintain",
        "Profiled projects, found performance bottlenecks, and optimized them",
        "Worked on refactors that improved performance and stability",
      ],
    },
    {
      icon: "🚀",
      logo: "assets/logos/imaginite.png",
      title: "imaginite Studios",
      subtitle: "Game Developer Intern · Adana",
      time: "Jun 2022 — Aug 2022",
      objectives: [
        "Worked across the lifecycle: design, prototyping, and testing",
        "Built core systems and features in Unity and C#",
        "Supported the team with QA, bug tracking, and publishing",
      ],
    },
    {
      icon: "🎓",
      logo: "assets/logos/ahi-evran.svg",
      title: "Ahi Evran University",
      subtitle: "B.Sc. Computer Engineering",
      time: "2019 — 2022",
      objectives: [
        "Learned programming, data structures, and software engineering",
        "Started making games and built multiple Unity projects",
      ],
    },
  ],

  certificates: [
    { icon: "🏅", name: "Unity Junior Programmer", by: "Unity Learn" },
    { icon: "🎓", name: "Educational Games with Unity", by: "BTK Academy" },
    { icon: "🌿", name: "Version Control: Git & GitHub", by: "BTK Academy" },
  ],

  // Her oyun için alanlar (sadece title, genre ve drive zorunlu):
  //   drive:    Google Drive dosya ID'si (kapak görseli + "Watch trailer" videosu)
  //   media:    clips/<media>.mp4 + shots/<media>.jpg (arka planda dönen klip ve kareler)
  //   platform: "Mobile" (telefon çerçevesi) veya "PC"
  //   studio:   hangi stüdyoda yapıldı (bilgi panelinde görünür)
  //   desc:     1-2 cümle: oyun ne, sen ne yaptın
  //   team, role, year: bilgi panelinde görünür (team ör. "Solo", "2 people")
  //   features: öne çıkan teknik işler listesi, ör. ["Object pooling", "Procedural levels"]
  //   store:    Google Play / App Store linki
  //   code:     GitHub repo linki ("Source code" butonu)
  //   tags, badge: ek etiketler ve kart üstündeki küçük rozet, ör. "✨ VIBE-CODED"
  // Boş bıraktığın alanlar sitede görünmez.
  projects: [
    { title: "Roll & Serve", genre: "Puzzle", platform: "Mobile", year: "2026", tags: ["✨ Vibe-coded"], badge: "✨ VIBE-CODED",
      desc: "Roll sushi from the ingredient trays and serve hungry customers on a conveyor belt. Built fast with AI-assisted vibe coding.",
      features: ["Recipe building and conveyor serving", "Combo multipliers and speed tips", "Restaurant rooms to unlock and decorate"],
      team: "Solo", drive: "1NUOjZf8C0dMcBguSS8ZJCLXpjKYTAmRP", media: "roll-and-serve" },
    { title: "Shot Boys", genre: "Action", platform: "Mobile", studio: "Udo Games",
      desc: "A top-down shooter: take out the enemies hiding behind cover to clear each level. Built in 4 days by a team of three during my internship at Udo Games, putting what we'd learned into practice.",
      team: "3 people · 4 days",
      tags: ["Team project"],
      features: ["Enemies hiding behind cover", "Level-by-level missions", "Built as a team in a 4-day sprint"],
      drive: "15a6FV56MQCgdL5-O4MINCVBgKx5HdXu1", media: "shot-boys" },
    { title: "Match Sweeper", genre: "Puzzle", platform: "Mobile",
      desc: "Clear the board by matching identical tiles before you run out of moves. It started as a case project, and I liked the result so much that I kept improving and polishing it afterwards.",
      team: "Solo",
      tags: ["Case project"],
      features: ["Tile matching on a grid", "A limited number of moves per level", "Kept polishing it after the case project"],
      drive: "19uAs0Z79P2ayQqxl9vlpjzpiYSGKcxDf", media: "match-sweeper" },
    { title: "True Shot", genre: "Action", platform: "Mobile",
      desc: "Aim the laser, take the shot and blast the enemies hiding in the maze. One of the games I built while learning Unity.",
      team: "Solo",
      tags: ["Learning project"],
      features: ["Laser aiming and shooting", "Maze levels with hidden enemies", "Game over and restart flow"],
      drive: "1F-HgRGzq9Hgza11XacCTCEyBHWPhd_-E", media: "true-shot" },
    { title: "Car Parking", genre: "Simulation", platform: "Mobile",
      desc: "Pick a car in the garage, upgrade its engine, brakes and speed, then take on the streets in career or free mode.",
      features: ["Garage with car selection", "Engine, brake and speed upgrades", "Career and free-drive modes"],
      team: "Solo", drive: "1NJQUefcA7uf1GDRrSeQjIz-XYcyp76O9", media: "car-parking" },
    { title: "Tile Match", genre: "Puzzle", platform: "Mobile",
      desc: "Fill the grid with the right colours to recreate the pattern shown at the top.",
      features: ["Colour patterns to recreate", "Tap-to-fill grid puzzles", "Level progression"],
      team: "Solo", drive: "1RYodmlHn4l98DR8yP8Uir4M3Wy-aI7LJ", media: "tile-match" },
    { title: "Multiplayer Car Racing", genre: "Racing", platform: "Mobile",
      desc: "A real-time multiplayer racing game built with Mirror: players join online, race each other through the city and choose between different game modes. Built with a teammate.",
      team: "2 people",
      tags: ["Mirror", "Team project"],
      engine: "Unity · C# · Mirror",
      features: ["Lobby, player spawning and vehicle sync", "Checkpoints, laps and a live leaderboard", "Optimized network traffic"], drive: "1VBrpvWGGXCpiVDaXpovPE8o2IiOrGi44", media: "multiplayer-car-racing" },
    { title: "Bottle Mismatch", genre: "Puzzle", platform: "Mobile",
      desc: "A hyper-casual sorting puzzle where you match bottles on a moving conveyor.",
      tags: ["Team project"],
      features: ["Matching, scoring and level progression", "Tuned through iterative playtesting", "Strong CPI in marketing tests"], team: "2 people", drive: "1W28qgABCqEgVjjQdXfCBjaju9iJ2zpyH", media: "bottle-mismatch" },
    { title: "Cargo Master", genre: "Casual", platform: "Mobile",
      desc: "Drive the truck down the track, pick up cargo and dodge the obstacles. A project I built to sharpen my skills while learning.",
      team: "Solo",
      tags: ["Learning project"],
      features: ["Runner-style truck driving", "Cargo to collect along the track", "Obstacles to dodge"],
      drive: "1W4daTFmHgcAjK6IO_MBmfJm_kqhE9ULt", media: "cargo-master" },
    { title: "Medieval Defence", genre: "Strategy", platform: "PC",
      desc: "A medieval tower defense game made for Steam: build walls and towers around your castle and hold off waves of enemies. Built with a teammate.",
      team: "2 people",
      tags: ["Steam", "Team project"],
      features: ["Enemy wave management", "Tower placement and upgrades", "Combat, UI and game progression", "Modular, scalable architecture"], drive: "1XShSz9T1wfbquNbo3jtsL-06WWeDeU7O", media: "medieval-defence" },
    { title: "Questions Land", genre: "Educational", platform: "Mobile", studio: "imaginite Studios",
      desc: "An educational game where you answer questions to earn coins and unlock new stations. Built during my internship at imaginite Studios.",
      tags: ["Internship project"],
      features: ["Questions to answer", "Coins to earn", "New stations to unlock"],
      team: "Solo", drive: "1bMMOoqLx419obw1gRUNHwxlLRpxYYx_z", media: "questions-land" },
    { title: "Pizza House", genre: "Casual", platform: "Mobile",
      desc: "Run your own pizza place: bake pizzas, serve customers at their tables and grow the restaurant. My university graduation project.",
      tags: ["Graduation project"],
      features: ["Baking and serving pizzas", "Customers seated at tables", "A restaurant that grows"],
      team: "Solo", drive: "1dDaNcNV24q_aufULiMorPXNZB_XT32nh", media: "pizza-house" },
    { title: "Cube Surfer", genre: "Casual", platform: "Mobile",
      desc: "Collect cubes to build a tower under your feet and surf over the walls in your way. My very first game.",
      team: "Solo",
      tags: ["First game"],
      features: ["Cube stacking runner", "Walls and obstacles to pass", "My first Unity project"],
      drive: "1fcvR4NywbNsx6S3_JSUKibgbHXUbIs4W", media: "cube-surfer" },
    { title: "Sruubby Dubby Saga", genre: "Casual", platform: "Mobile",
      desc: "A colourful match puzzle: clear the board by matching pieces and finish each level's goal. Built as a case project.",
      tags: ["Case project"],
      features: ["Match puzzle levels", "A goal to finish in every level", "Built as a case project"],
      team: "Solo", drive: "1jAt_1kA6j9aHPOvkqlRqc33Kn4izicCL", media: "sruubby-dubby-saga" },
    { title: "Map Rush", genre: "Casual", platform: "Mobile",
      desc: "A puzzle game for kids: rotate the path tiles to complete the road and send the character on their way before time runs out.",
      tags: ["For kids"],
      features: ["Rotating hexagon path tiles", "Timed road puzzles", "Characters to choose from"],
      team: "Solo", drive: "1k1h2na5vLkJoAawLF-2ksExZrv_V1RfM", media: "map-rush" },
    { title: "Slice The Target", genre: "Casual", platform: "Mobile",
      desc: "Aim carefully and slice the targets on the table. A game I made while learning Unity.",
      team: "Solo",
      tags: ["Learning project"],
      features: ["Aim-and-slice mechanic", "Targets to hit in every level", "Built while learning Unity"],
      drive: "1wWlxISEquSNONs7qYQ7lzQ-LP0Im5xsI", media: "slice-the-target" },
    { title: "Home Design – Grid System", genre: "Simulation", platform: "Mobile",
      desc: "Design rooms by placing furniture on a grid: every item snaps into place, so you can build and rearrange the whole room.",
      features: ["Grid-based furniture placement", "Items that snap into place", "Rooms to design and rearrange"],
      team: "Solo", drive: "1xQ_sojbrsefGUCN6ITOxN70kv1Zf5nGa", media: "home-design-grid-system" },
    { title: "Collect The Laundry", genre: "Casual", platform: "Mobile", studio: "imaginite Studios",
      desc: "Take the clothes off the line and sort them into the matching baskets. Built as a case project.",
      tags: ["Case project"],
      features: ["Clothes to take off the line", "Sorting by colour into baskets", "Built as a case project"],
      team: "Solo", drive: "1yT9xUi_4IeyLKqvToWLxi1Yc1TJAGc8N", media: "collect-the-laundry" },
  ],
};
