const SUBJECTS = [
  {
    id: "science",
    name: "Science",
    icon: "🔬",
    color: "#7c6cff",
    facts: [
      {
        myth: "The tongue has a \"taste map\" — sweet at the tip, bitter at the back.",
        reality: "All taste qualities can be detected across the whole tongue. The \"map\" comes from a mistranslated 1901 German paper; a 2006 review confirmed taste receptors are distributed everywhere.",
        since: 2006,
        sources: [
          { label: "Wikipedia: Tongue map", url: "https://en.wikipedia.org/wiki/Tongue_map" },
          { label: "Wikipedia: Taste", url: "https://en.wikipedia.org/wiki/Taste" }
        ]
      },
      {
        myth: "Humans have only five senses.",
        reality: "Scientists recognize many more — proprioception (body position), balance, temperature, pain, hunger, and others. The exact count is debated, but it is well above five.",
        since: 1990,
        sources: [
          { label: "Wikipedia: Sense (other senses)", url: "https://en.wikipedia.org/wiki/Sense" }
        ]
      },
      {
        myth: "You only use 10% of your brain.",
        reality: "Brain imaging (PET, fMRI) shows virtually every region has activity at some point, and most of the brain is active even at rest. The myth dates to early-1900s self-help books.",
        since: 1980,
        sources: [
          { label: "Wikipedia: Ten percent of the brain myth", url: "https://en.wikipedia.org/wiki/Ten_percent_of_the_brain_myth" }
        ]
      },
      {
        myth: "Lightning never strikes the same place twice.",
        reality: "It strikes the same place repeatedly — the Empire State Building is hit roughly 25 times a year. Tall, isolated, pointed objects are favored targets.",
        since: 1930,
        sources: [
          { label: "Wikipedia: Lightning", url: "https://en.wikipedia.org/wiki/Lightning" },
          { label: "Wikipedia: List of common misconceptions", url: "https://en.wikipedia.org/wiki/List_of_common_misconceptions" }
        ]
      },
      {
        myth: "Goldfish have a three-second memory.",
        reality: "Goldfish can remember for months and can be trained to respond to lights, sounds, and feeding times (studies since the early 2000s).",
        since: 2003,
        sources: [
          { label: "Wikipedia: Goldfish (memory)", url: "https://en.wikipedia.org/wiki/Goldfish" }
        ]
      },
      {
        myth: "Sugar makes children hyperactive.",
        reality: "A 1994 meta-analysis of 23 controlled studies found no behavioral effect of sugar on children. Parents' expectations, not sugar, change how they perceive behavior.",
        since: 1994,
        sources: [
          { label: "Wikipedia: Sugar", url: "https://en.wikipedia.org/wiki/Sugar" },
          { label: "PubMed search: Wolraich et al. 1994 meta-analysis", url: "https://pubmed.ncbi.nlm.nih.gov/?term=Wolraich+sugar+behavior+1994" }
        ]
      },
      {
        myth: "Glass is a slow-moving liquid — old windows are thicker at the bottom because it flowed down.",
        reality: "Glass is an amorphous solid and does not flow. Old panes vary in thickness because of how they were manufactured, confirmed experimentally in the late 1990s.",
        since: 1998,
        sources: [
          { label: "Wikipedia: Glass", url: "https://en.wikipedia.org/wiki/Glass" },
          { label: "Wikipedia: Amorphous solid", url: "https://en.wikipedia.org/wiki/Amorphous_solid" }
        ]
      },
      {
        myth: "You need to drink 8 glasses of water a day.",
        reality: "The \"8×8 rule\" has no scientific basis (Heinz Valtin's 2002 review). Fluid needs vary with diet, climate, and activity — food provides a large share.",
        since: 2002,
        sources: [
          { label: "Wikipedia: Drinking water", url: "https://en.wikipedia.org/wiki/Drinking_water" },
          { label: "PubMed search: Valtin 2002 hydration review", url: "https://pubmed.ncbi.nlm.nih.gov/?term=Valtin+HE+hydration+2002" }
        ]
      },
      {
        myth: "Shaving makes hair grow back thicker, darker, or faster.",
        reality: "A 1928 clinical study — and every repeat since — found shaving has no effect on growth rate or texture. The blunt tip of a cut hair just feels coarser.",
        since: 1928,
        sources: [
          { label: "Wikipedia: Shaving", url: "https://en.wikipedia.org/wiki/Shaving" }
        ]
      },
      {
        myth: "Humans evolved from chimpanzees.",
        reality: "Humans and chimpanzees share a common ancestor that lived about 6–7 million years ago; we did not descend from modern apes. Genomic comparisons since the 2000s confirm this.",
        since: 2005,
        sources: [
          { label: "Wikipedia: Human evolution", url: "https://en.wikipedia.org/wiki/Human_evolution" },
          { label: "Wikipedia: Chimpanzee", url: "https://en.wikipedia.org/wiki/Chimpanzee" }
        ]
      },
      {
        myth: "The Great Wall of China is the only human-made object visible from space.",
        reality: "It is not visible to the naked eye from low Earth orbit, let alone the Moon — Apollo astronauts confirmed this. It is hard to spot even from low orbit without aid.",
        since: 1969,
        sources: [
          { label: "Wikipedia: List of common misconceptions", url: "https://en.wikipedia.org/wiki/List_of_common_misconceptions" },
          { label: "Wikipedia: Great Wall of China", url: "https://en.wikipedia.org/wiki/Great_Wall_of_China" }
        ]
      },
      {
        myth: "Dropping a penny from a skyscraper can kill someone.",
        reality: "A penny reaches a terminal velocity of only about 30–50 mph due to air resistance — it might sting, but it cannot kill. Tested experimentally in 2003.",
        since: 2003,
        sources: [
          { label: "Wikipedia: Terminal velocity", url: "https://en.wikipedia.org/wiki/Terminal_velocity" },
          { label: "Wikipedia: List of common misconceptions", url: "https://en.wikipedia.org/wiki/List_of_common_misconceptions" }
        ]
      },
      {
        myth: "There are only three states of matter: solid, liquid, and gas.",
        reality: "Plasma was identified in the 1920s, and states like Bose–Einstein condensates were created in 1995. Many more states of matter are recognized today.",
        since: 1995,
        sources: [
          { label: "Wikipedia: State of matter", url: "https://en.wikipedia.org/wiki/State_of_matter" },
          { label: "Wikipedia: Bose–Einstein condensate", url: "https://en.wikipedia.org/wiki/Bose-Einstein_condensate" }
        ]
      },
      {
        myth: "The \"dark side\" of the Moon never gets sunlight.",
        reality: "Every part of the Moon gets about two weeks of sunlight each lunar month. The far side was first photographed by the Soviet Luna 3 probe in 1959.",
        since: 1959,
        sources: [
          { label: "Wikipedia: Far side of the Moon", url: "https://en.wikipedia.org/wiki/Far_side_of_the_Moon" },
          { label: "Wikipedia: Luna 3", url: "https://en.wikipedia.org/wiki/Luna_3" }
        ]
      }
    ]
  },
  {
    id: "history",
    name: "History",
    icon: "🏛️",
    color: "#ffb454",
    facts: [
      {
        myth: "Columbus proved the Earth was round.",
        reality: "Educated Europeans in 1492 already knew the Earth was spherical — Eratosthenes had measured its circumference around 240 BC. Columbus misjudged its size, which is why he thought the Caribbean was Asia.",
        since: 1828,
        sources: [
          { label: "Wikipedia: Christopher Columbus", url: "https://en.wikipedia.org/wiki/Christopher_Columbus" },
          { label: "Wikipedia: Spherical Earth", url: "https://en.wikipedia.org/wiki/Spherical_Earth" }
        ]
      },
      {
        myth: "Marie Antoinette said \"Let them eat cake.\"",
        reality: "There is no record she ever said it. The phrase appears in Rousseau's writing when she was a child in Austria, and was spread as revolutionary propaganda.",
        since: 1900,
        sources: [
          { label: "Wikipedia: Let them eat cake", url: "https://en.wikipedia.org/wiki/Let_them_eat_cake" }
        ]
      },
      {
        myth: "Napoleon was unusually short.",
        reality: "He was about 5'6\"–5'7\" (168–170 cm) — average for a Frenchman of his era. The myth comes from British propaganda cartoons and confusion between French and English inches.",
        since: 1900,
        sources: [
          { label: "Wikipedia: Napoleon complex (height myth)", url: "https://en.wikipedia.org/wiki/Napoleon_complex" }
        ]
      },
      {
        myth: "Vikings wore horned helmets into battle.",
        reality: "No archaeological evidence supports this. Horned helmets appear in 19th-century stage costumes, notably Wagner's operas. Excavated Viking helmets are plain.",
        since: 1890,
        sources: [
          { label: "Wikipedia: Horned helmet (the myth)", url: "https://en.wikipedia.org/wiki/Horned_helmet" }
        ]
      },
      {
        myth: "The Salem \"witches\" were burned at the stake.",
        reality: "Nineteen people were hanged and one was pressed to death in 1692. Burning was never used in the Salem trials — that was European practice.",
        since: 1820,
        sources: [
          { label: "Wikipedia: Salem witch trials", url: "https://en.wikipedia.org/wiki/Salem_witch_trials" }
        ]
      },
      {
        myth: "George Washington's dentures were made of wood.",
        reality: "His dentures were made of ivory, gold, lead, and human and animal teeth — never wood. The wood myth may come from stained ivory.",
        since: 1830,
        sources: [
          { label: "Mount Vernon: George Washington's teeth", url: "https://www.mountvernon.org/george-washington/health/teeth/" },
          { label: "Wikipedia: George Washington", url: "https://en.wikipedia.org/wiki/George_Washington" }
        ]
      },
      {
        myth: "People in the Middle Ages believed the Earth was flat.",
        reality: "Medieval scholars such as Bede and Aquinas knew the Earth was round. The flat-Earth myth was invented in the 19th century and debunked as history by historians in the late 20th century (Jeffrey Russell, 1997).",
        since: 1997,
        sources: [
          { label: "Wikipedia: Myth of the flat Earth", url: "https://en.wikipedia.org/wiki/Myth_of_the_flat_Earth" }
        ]
      },
      {
        myth: "Thomas Edison invented the light bulb.",
        reality: "Dozens of inventors had working incandescent lamps before Edison. His 1879 carbon-filament bulb was the first commercially practical one — an improvement, not the invention.",
        since: 1920,
        sources: [
          { label: "Wikipedia: Incandescent light bulb", url: "https://en.wikipedia.org/wiki/Incandescent_light_bulb" }
        ]
      }
    ]
  },
  {
    id: "geography",
    name: "Geography",
    icon: "🌍",
    color: "#4fd1c5",
    facts: [
      {
        myth: "The Sahara is the world's largest desert.",
        reality: "By area, Antarctica is the largest desert (a cold desert, receiving very little precipitation). The Sahara is the largest hot desert.",
        since: 1950,
        sources: [
          { label: "Wikipedia: Desert", url: "https://en.wikipedia.org/wiki/Desert" },
          { label: "Wikipedia: Antarctic Desert", url: "https://en.wikipedia.org/wiki/Antarctic_Desert" }
        ]
      },
      {
        myth: "The Nile is definitively the longest river in the world.",
        reality: "Expeditions and satellite measurements since 2007–2014 suggest the Amazon may be slightly longer, depending on how tributaries are measured. The question is now genuinely debated.",
        since: 2014,
        sources: [
          { label: "Wikipedia: Nile", url: "https://en.wikipedia.org/wiki/Nile" },
          { label: "Wikipedia: Amazon River", url: "https://en.wikipedia.org/wiki/Amazon_River" }
        ]
      },
      {
        myth: "Mount Everest is the tallest mountain on Earth.",
        reality: "Everest is the highest above sea level. But Mauna Kea in Hawaii is taller measured from its base on the seafloor — about 10,200 m versus Everest's 8,849 m.",
        since: 1900,
        sources: [
          { label: "Wikipedia: Mount Everest", url: "https://en.wikipedia.org/wiki/Mount_Everest" },
          { label: "Wikipedia: Mauna Kea", url: "https://en.wikipedia.org/wiki/Mauna_Kea" }
        ]
      },
      {
        myth: "There are four oceans.",
        reality: "The Southern Ocean surrounding Antarctica is now recognized as the fifth ocean — by National Geographic in 2021 (the IOC had recognized it in 2000).",
        since: 2021,
        sources: [
          { label: "Wikipedia: Southern Ocean", url: "https://en.wikipedia.org/wiki/Southern_Ocean" },
          { label: "Wikipedia: Ocean", url: "https://en.wikipedia.org/wiki/Ocean" }
        ]
      },
      {
        myth: "The Dead Sea is the saltiest body of water on Earth.",
        reality: "It is the lowest land elevation on Earth, but it is not the saltiest — Don Juan Pond in Antarctica and several other hypersaline lakes are far saltier.",
        since: 1970,
        sources: [
          { label: "Wikipedia: Dead Sea", url: "https://en.wikipedia.org/wiki/Dead_Sea" },
          { label: "Wikipedia: Don Juan Pond (Antarctica)", url: "https://en.wikipedia.org/wiki/Don_Juan_Pond_%28Antarctica%29" }
        ]
      },
      {
        myth: "Africa is the largest continent.",
        reality: "Asia is the largest by area — about 44.6 million km² compared with Africa's 30.3 million km².",
        since: 1900,
        sources: [
          { label: "Wikipedia: List of continents by area", url: "https://en.wikipedia.org/wiki/List_of_continents_by_area" }
        ]
      }
    ]
  },
  {
    id: "math",
    name: "Math",
    icon: "➗",
    color: "#f472b6",
    facts: [
      {
        myth: "0.999… is not really equal to 1 — it's just very close.",
        reality: "0.999… equals 1 exactly. They are the same number written two ways; this has been provable with standard arithmetic since the 19th century.",
        since: 1872,
        sources: [
          { label: "Wikipedia: 0.999...", url: "https://en.wikipedia.org/wiki/0.999..." }
        ]
      },
      {
        myth: "You can't take the square root of a negative number.",
        reality: "You can: that's what imaginary numbers are (i = √−1), formalized in the 16th century and now essential to physics, engineering, and signal processing.",
        since: 1572,
        sources: [
          { label: "Wikipedia: Imaginary number", url: "https://en.wikipedia.org/wiki/Imaginary_number" }
        ]
      },
      {
        myth: "22/7 is the exact value of π.",
        reality: "22/7 is only an approximation. π is irrational — proven by Johann Lambert in 1761 — meaning its digits never repeat or terminate.",
        since: 1761,
        sources: [
          { label: "Wikipedia: Pi", url: "https://en.wikipedia.org/wiki/Pi" }
        ]
      },
      {
        myth: "The angles of a triangle always add up to 180°.",
        reality: "Only in flat (Euclidean) space. On curved surfaces, triangles can sum to more or less than 180°. Non-Euclidean geometry was developed in the 1830s and is essential to Einstein's relativity.",
        since: 1830,
        sources: [
          { label: "Wikipedia: Non-Euclidean geometry", url: "https://en.wikipedia.org/wiki/Non-Euclidean_geometry" }
        ]
      },
      {
        myth: "A straight line is always the shortest path between two points.",
        reality: "In flat space, yes. In curved space — including curved spacetime — the shortest path is a geodesic, which can look curved. Einstein's general relativity (1915) is built on this.",
        since: 1915,
        sources: [
          { label: "Wikipedia: Geodesic", url: "https://en.wikipedia.org/wiki/Geodesic" },
          { label: "Wikipedia: General relativity", url: "https://en.wikipedia.org/wiki/General_relativity" }
        ]
      },
      {
        myth: "After nine heads in a row, tails is \"due\".",
        reality: "Coins have no memory. Each flip is independent — a 50/50 chance every time. This is the gambler's fallacy, understood since probability theory was formalized in the 18th century.",
        since: 1713,
        sources: [
          { label: "Wikipedia: Gambler's fallacy", url: "https://en.wikipedia.org/wiki/Gambler%27s_fallacy" }
        ]
      }
    ]
  },
  {
    id: "health",
    name: "Health & Medicine",
    icon: "💉",
    color: "#fb7185",
    facts: [
      {
        myth: "Vaccines cause autism.",
        reality: "The 1998 paper behind this claim was found to be fraudulent and was retracted in 2010. Dozens of large studies since have found no link between vaccines and autism.",
        since: 2010,
        sources: [
          { label: "Wikipedia: MMR vaccine and autism", url: "https://en.wikipedia.org/wiki/MMR_vaccine_and_autism" },
          { label: "The Lancet: 2010 retraction of the Wakefield paper", url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(10)60517-8/fulltext" }
        ]
      },
      {
        myth: "You catch a cold from being cold or wet.",
        reality: "Colds are caused by viruses, not temperature. Controlled studies since the late 1960s have found chilling does not increase infection risk.",
        since: 1968,
        sources: [
          { label: "Wikipedia: Common cold (causes)", url: "https://en.wikipedia.org/wiki/Common_cold" }
        ]
      },
      {
        myth: "Cracking your knuckles causes arthritis.",
        reality: "A 1998 study — by Donald Unger, who cracked the knuckles of one hand daily for 60 years — found no difference in arthritis rates between his hands.",
        since: 1998,
        sources: [
          { label: "Wikipedia: Cracking knuckles", url: "https://en.wikipedia.org/wiki/Cracking_knuckles" },
          { label: "PubMed search: Unger knuckle-cracking study (1998)", url: "https://pubmed.ncbi.nlm.nih.gov/?term=Unger+knuckle+cracking+arthritis+1998" }
        ]
      },
      {
        myth: "You swallow spiders in your sleep.",
        reality: "There is no evidence for this at all. The myth was traced to a 1993 magazine article that was itself about how easily myths spread.",
        since: 1993,
        sources: [
          { label: "Wikipedia: List of common misconceptions", url: "https://en.wikipedia.org/wiki/List_of_common_misconceptions" }
        ]
      },
      {
        myth: "Reading in dim light permanently damages your eyes.",
        reality: "Dim light can cause eyestrain and headaches, but studies have found no permanent damage to eyesight.",
        since: 1960,
        sources: [
          { label: "Wikipedia: Eyestrain", url: "https://en.wikipedia.org/wiki/Eyestrain" }
        ]
      },
      {
        myth: "You must wait 30 minutes after eating before swimming.",
        reality: "There is no evidence that swimming after eating causes dangerous cramps or drowning. The rule has no scientific basis.",
        since: 1961,
        sources: [
          { label: "Wikipedia: Swimming (safety)", url: "https://en.wikipedia.org/wiki/Swimming" }
        ]
      },
      {
        myth: "Eating carrots gives you night vision.",
        reality: "Carrots are rich in vitamin A and support normal vision, but the night-vision claim was British WWII propaganda to hide the existence of radar.",
        since: 1945,
        sources: [
          { label: "Wikipedia: Carrot", url: "https://en.wikipedia.org/wiki/Carrot" }
        ]
      },
      {
        myth: "Hair and nails keep growing after death.",
        reality: "They don't grow. Skin dehydrates and retracts after death, which makes hair and nails appear longer.",
        since: 1930,
        sources: [
          { label: "Wikipedia: Decomposition", url: "https://en.wikipedia.org/wiki/Decomposition" }
        ]
      },
      {
        myth: "BMI is a reliable measure of an individual's health.",
        reality: "BMI ignores muscle mass, fat distribution, and ethnicity. Since the 2010s, major medical bodies — including the AMA in 2023 — recommend using it only alongside other health measures.",
        since: 2013,
        sources: [
          { label: "Wikipedia: Body mass index (criticism)", url: "https://en.wikipedia.org/wiki/Body_mass_index" },
          { label: "AMA press release (2023): new BMI policy", url: "https://www.ama-assn.org/press-center/press-releases/ama-adopts-new-policy-clarifying-role-bmi-measure-medicine" }
        ]
      }
    ]
  },
  {
    id: "mind",
    name: "Language & Mind",
    icon: "🗣️",
    color: "#a3e635",
    facts: [
      {
        myth: "You should never end a sentence with a preposition.",
        reality: "The rule was imported from Latin by 18th-century grammarians. English has allowed sentence-final prepositions since Old English — \"What are you looking at?\"",
        since: 1762,
        sources: [
          { label: "Wikipedia: Preposition stranding", url: "https://en.wikipedia.org/wiki/Preposition_stranding" }
        ]
      },
      {
        myth: "You must never split an infinitive.",
        reality: "Same origin as the preposition rule. Split infinitives appear throughout English literature — \"to boldly go\" is perfectly fine.",
        since: 1762,
        sources: [
          { label: "Wikipedia: Split infinitive", url: "https://en.wikipedia.org/wiki/Split_infinitive" },
          { label: "Wikipedia: Infinitive", url: "https://en.wikipedia.org/wiki/Infinitive" }
        ]
      },
      {
        myth: "\"Literally\" can only mean \"in a literal sense.\"",
        reality: "Dictionaries have recorded the figurative use (\"literally exploded\") since the 18th century — Austen, Dickens, and Twain all used it that way. Merriam-Webster added the sense in 2013.",
        since: 2013,
        sources: [
          { label: "Merriam-Webster: literally", url: "https://www.merriam-webster.com/dictionary/literally" },
          { label: "Wikipedia: Literal and figurative language", url: "https://en.wikipedia.org/wiki/Literal_and_figurative_language" }
        ]
      },
      {
        myth: "\"Ain't\" is not a word — it's bad grammar.",
        reality: "\"Ain't\" has been used in English since the 1700s across regions and social classes. It is nonstandard in formal writing, but not ungrammatical; dictionaries have listed it since the 1960s.",
        since: 1961,
        sources: [
          { label: "Wikipedia: Ain't", url: "https://en.wikipedia.org/wiki/Ain%27t" }
        ]
      },
      {
        myth: "Left-brained people are logical and right-brained people are creative.",
        reality: "A 2013 brain-imaging study found no evidence that one hemisphere dominates in a way that determines personality or thinking style. Both sides work together on almost everything.",
        since: 2013,
        sources: [
          { label: "Wikipedia: Lateralization of brain function", url: "https://en.wikipedia.org/wiki/Lateralization_of_brain_function" }
        ]
      },
      {
        myth: "You learn best when taught in your preferred \"learning style\" (visual, auditory, or kinesthetic).",
        reality: "A 2008 review of the research (Pashler et al.) found no evidence that matching instruction to a learning style improves outcomes. Teaching to the material works better.",
        since: 2008,
        sources: [
          { label: "Wikipedia: Learning styles", url: "https://en.wikipedia.org/wiki/Learning_styles" },
          { label: "Pashler et al. 2008 (doi.org)", url: "https://doi.org/10.1111/j.1529-1006.2008.00082.x" }
        ]
      },
      {
        myth: "Lie detectors (polygraphs) are scientifically reliable.",
        reality: "A 2003 National Academy of Sciences report found polygraphs cannot reliably distinguish lying from anxiety. They are inadmissible in many courts for this reason.",
        since: 2003,
        sources: [
          { label: "Wikipedia: Polygraph", url: "https://en.wikipedia.org/wiki/Polygraph" },
          { label: "National Academies Press: The Polygraph and Lie Detection (2003)", url: "https://nap.nationalacademies.org/catalog/10420/the-polygraph-and-lie-detection" }
        ]
      },
      {
        myth: "Hypnosis can reliably recover repressed memories.",
        reality: "Hypnosis increases people's confidence in memories but also makes false memories more likely. Memory is reconstructive, not a recording — established by research since the 1990s.",
        since: 1994,
        sources: [
          { label: "Wikipedia: Repressed memory", url: "https://en.wikipedia.org/wiki/Repressed_memory" },
          { label: "Wikipedia: Hypnosis", url: "https://en.wikipedia.org/wiki/Hypnosis" }
        ]
      }
    ]
  }
];

const ERAS = [
  { id: "deco",       name: "Art Deco",                              from: 1920, to: 1939, breakYear: 1925, note: "popularised at the 1925 Paris Exposition des Arts Décoratifs" },
  { id: "wartime",    name: "Wartime modernism (poster propaganda)", from: 1940, to: 1949, breakYear: 1940, note: "bold propaganda-poster graphics of the 1940s" },
  { id: "midcentury", name: "Mid-Century Modern",                    from: 1950, to: 1956, breakYear: 1950, note: "postwar boom: atomic shapes, pastels, friendly geometry" },
  { id: "swiss",      name: "Swiss / International Typographic Style", from: 1957, to: 1966, breakYear: 1957, note: "Helvetica (1957) and the strict grid took over" },
  { id: "psychedelic", name: "Psychedelic",                          from: 1967, to: 1975, breakYear: 1967, note: "Summer of Love, 1967" },
  { id: "punk",       name: "Punk / new wave",                       from: 1976, to: 1980, breakYear: 1976, note: "punk graphics exploded in 1976" },
  { id: "memphis",    name: "Memphis / postmodern 80s",              from: 1981, to: 1989, breakYear: 1981, note: "Memphis Milano founded by Ettore Sottsass, 1981" },
  { id: "grunge",     name: "Grunge",                                from: 1990, to: 1996, breakYear: 1991, note: "Seattle scene and Nirvana's Nevermind, 1991" },
  { id: "y2k",        name: "Y2K / techno chrome",                   from: 1997, to: 2003, breakYear: 1997, note: "chrome, gloss and cyber graphics peak toward 2000" },
  { id: "web20",      name: "Web 2.0",                               from: 2004, to: 2012, breakYear: 2004, note: "'Web 2.0' popularised at the 2004 O'Reilly conference; glossy aqua UI" },
  { id: "flat",       name: "Flat design",                           from: 2013, to: 2019, breakYear: 2013, note: "iOS 7 (2013) and Material Design killed skeuomorphism" },
  { id: "modern",     name: "Contemporary dark / glass",             from: 2020, to: 2200, breakYear: 2020, note: "dark mode and glassmorphism mainstream from 2020" }
];

const REGIONS = [
  { id: "north-america", name: "North America", startAge: 6, gradAge: 18, note: "kindergarten at ~6, 12 grades; graduates at ~17–18" },
  { id: "europe",        name: "Europe",        startAge: 6, gradAge: 19, note: "primary at ~6–7; secondary ends at ~18–19 depending on country" },
  { id: "south-america", name: "South America", startAge: 6, gradAge: 17, note: "primary at ~6; secondary (e.g. ensino médio) ends at ~17–18" },
  { id: "asia",          name: "Asia",          startAge: 6, gradAge: 18, note: "primary at ~5–6; high school ends at ~18" },
  { id: "africa",        name: "Africa",        startAge: 7, gradAge: 19, note: "systems vary widely by country; secondary often ends at ~18–19" }
];
