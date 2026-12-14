// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  series: { n: "Comic book series", count: 339, min: 6, person: 0, f: ["Publisher", "Created by", "Characters", "Genre"] },
  novel: { n: "Graphic novels", count: 65, min: 4, person: 0, f: ["Author", "Illustrator", "Publisher", "Awards"] },
  strip: { n: "Comic strips", count: 118, min: 5, person: 0, f: ["Created by", "Published in"] },
  web: { n: "Webcomics", count: 103, min: 3, person: 0, f: ["Created by"] },
  story: { n: "Famous storylines and crossovers", count: 81, min: 4, person: 0, f: ["Publisher", "Written by", "Characters"] },
  character: { n: "Comic book characters", count: 986, min: 10, person: 0, f: ["Powers", "Publisher", "Created by", "First appearance", "Universe", "Team"] },
  team: { n: "Superhero teams and groups", count: 28, min: 4, person: 0, f: ["Publisher", "Created by", "Members", "Universe"] },
  universe: { n: "Comic universes and worlds", count: 56, min: 6, person: 0, f: ["Publisher", "Created by", "Part of"] },
  award: { n: "Comics awards", count: 38, min: 3, person: 0, f: ["Presented by"] },
  artist: { n: "Comic artists and cartoonists", count: 637, min: 12, person: 1, f: ["Known for", "Awards", "Employer"] },
  writer: { n: "Comic writers", count: 603, min: 8, person: 1, f: ["Known for", "Awards", "Employer"] }
};
