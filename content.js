/*
  ============================================================
  ALL OF THE SITE'S CONTENT LIVES IN THIS FILE.
  To update the site, edit the text below and upload this file again.
  Anything in [SQUARE BRACKETS] is a placeholder waiting for real content.

  Pictures and videos: put the file in the "media" folder, then set
    media: { type: "image", src: "media/your-file.jpg", alt: "what it shows" }
  or
    media: { type: "video", src: "media/your-file.mp4", alt: "what it shows" }
  ============================================================
*/
window.SITE = {
  name: "Qinyang Wu",
  badge: "HCI researcher · AR · PhD candidate",
  headlineStart: "I design AR that helps people",
  headlineHighlight: "explore places",
  intro:
    "My research looks at how a virtual guide and a visitor share the work of exploring a real landscape: who picks where to go, who finds the way, who leads.",
  location: "[CITY], New Zealand",

  // The places on the island. x / y = where the pin sits on the map (percent).
  // To add a project: copy one block, give it a new id, number, colour and position.
  projects: [
    {
      id: "scenicar",
      n: "01",
      title: "ScenicAR",
      tag: "Research",
      color: "#FF9EBB",
      x: 18, y: 62,
      media: { type: "placeholder", text: "[DEMO VIDEO: ScenicAR in use]" },
      blurb:
        "An AR guide that shares exploration with visitors at a scenic site, compared across Guided, Quest and Explore conditions.",
      quest: "now head down to the sandy beach on the west shore.",
      links: []
    },
    {
      id: "godley-head",
      n: "02",
      title: "Godley Head study",
      tag: "Field study",
      color: "#FFE07A",
      x: 42, y: 30,
      media: { type: "placeholder", text: "[PHOTO: on site at Godley Head]" },
      blurb:
        "An in-the-wild user study of AR exploration on a coastal headland. [ONE LINE ON WHAT YOU ARE TESTING]",
      quest: "climb to the highest hill, where the wind meets the cliffs.",
      links: []
    },
    {
      id: "new-game",
      n: "03",
      title: "[NEW GAME TITLE]",
      tag: "Game",
      color: "#D9C8FF",
      x: 66, y: 58,
      media: { type: "placeholder", text: "[GAMEPLAY GIF]" },
      blurb: "[ONE LINE ABOUT YOUR NEW GAME IDEA]",
      quest: "find where playtime begins, by the trees in the east.",
      links: []
    },
    {
      id: "sticker-book",
      n: "04",
      title: "Sticker Book",
      tag: "Lab notes",
      color: "#9BE3C4",
      x: 82, y: 24,
      media: { type: "placeholder", text: "[SCREENSHOT]" },
      blurb:
        "A shelved experiment: turning any picture into layered stickers, and what browser-side segmentation could not yet do.",
      quest: "something is peeling off in the far north-east corner…",
      links: []
    }
  ],

  // The order of the quest puzzles (by project id).
  questOrder: ["godley-head", "scenicar", "new-game", "sticker-book"],

  papers: [
    { venue: "IEEE VR 2027", color: "#FF9EBB", title: "[POSTER TITLE]", detail: "[AUTHORS] · [STATUS]", url: "" },
    { venue: "MobileHCI 2027", color: "#9BE3C4", title: "[PAPER TITLE: ScenicAR full paper]", detail: "[AUTHORS] · [STATUS]", url: "" },
    { venue: "PhD thesis", color: "#D9C8FF", title: "[THESIS TITLE]", detail: "[UNIVERSITY] · expected late 2027", url: "" }
  ],

  about:
    "[TWO OR THREE LINES ABOUT YOU: what you study, what you like building, what kind of role you are looking for.]",
  photo: "", // e.g. "media/me.jpg"
  cv: "", // e.g. "media/Qinyang-Wu-CV.pdf"
  email: "", // e.g. "you@example.com"
  links: [
    { label: "GitHub", url: "https://github.com/qinyang-wu" },
    { label: "Google Scholar", url: "" },
    { label: "LinkedIn", url: "" }
  ]
};
