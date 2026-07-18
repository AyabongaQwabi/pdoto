export type RightsState =
  | "direct"
  | "streaming-only"
  | "external-label"
  | "coming-soon"
  | "archive"
  | "unavailable";

export type Track = {
  title: string;
  duration?: string;
  previewUrl: string | null;
  fullTrackBlobKey: string | null;
  priceZAR: number;
};

export type Release = {
  slug: string;
  catalogueCode?: string;
  title: string;
  format: "album" | "ep" | "single" | "collaboration";
  year: string;
  description: string;
  label?: string;
  credits: string[];
  coverArt: string | null;
  rightsState: RightsState;
  tracks: Track[];
  projectPriceZAR?: number;
  projectBlobKey?: string | null;
  downloadFormat: string;
  downloadSizeMB: number;
  externalUrl?: string;
  youtubePlaylistId?: string;
};

const trackFiles: Record<string, string> = {
  "Above Water": "/files/Above Water-(1080p25).mp4",
  "Waiting (feat. Fuego Phoenix)": "/files/Above Water-(1080p25).mp4",
  "Take Flight": "/files/Take Flight-(1080p25).mp4",
  "Top of the Hill (feat. Mr. Brown & CK the Dj)": "/files/Top of the Hill (feat. Mr. Brown & CK the Dj)-(1080p25).mp4",
  "Prayin' Hxndz (feat. Ceazor)": "/files/Prayin' Hxndz (feat. CEAZOR)-(1080p25).mp4",
  "Follow (feat. PH Raw X & RAS)": "/files/Follow (feat. PH Raw X & Ras)-(1080p25).mp4",
  "Lost VoiceMxail": "/files/Lost VoiceMxail-(1080p25).mp4",
  "For You (feat. Rae.Chil)": "/files/For You (feat. Rae. Chil)-(1080p25).mp4",
  "Close": "/files/Close-(1080p25).mp4",
  "Like White Doves (feat. MsNthabi & Reverb360)": "/files/Like White Doves (feat. MsNthabi & Reverb360)-(1080p25).mp4",
  "My Last 20 (feat. Percy Mthunzi)": "/files/My Last 20 (feat. Percy Mthunzi)-(1080p25).mp4",
  "Hallelujah (feat. Kea Zawade)": "/files/Hallelujah (feat. Kea Zawade)-(1080p25).mp4",
  "Leviticus Freestyle": "/files/Leviticus Freestyle-(1080p25).mp4",
  "Nah Fam (feat. CeaZorbantu, YoungstaCPT & Khumo Leff)": "/files/Nah Fam (feat. CeaZorbantu, YoungstaCPT & Khumo Leff)-(1080p25).mp4",
  "YDKM II (feat. Mali D)": "/files/YDKM II (feat. Mali D)-(1080p25).mp4",
  "Need Somebody (feat. CeaZorbantu)": "/files/Need Somebody (feat. CeaZorbantu)-(1080p25).mp4",
  "Heaven's Gate": "/files/Heaven's Gate-(1080p25).mp4",
  "God Like": "/files/God Like-(1080p25).mp4",
  "God Is On Our Side (feat. IMP THA DON)": "/files/God Is On Our Side (feat. IMP THA DON)-(1080p25).mp4",
  "Exodus": "/files/Exodus-(1080p25).mp4",
  "Moments": "/files/Moments-(1080p25).mp4",
  "Nomsa Skit": "/files/Nomsa Skit-(1080p25).mp4",
  "Son of Nomsa": "/files/Son Of Nomsa-(1080p25).mp4",
  "Pray (feat. Harmony Skade)": "/files/Pray (feat. Harmony Skade)-(1080p25).mp4",
  "Glory (Bonus)": "/files/Glory (Bonus)-(1080p25).mp4",
  "Lungelwa's Lullaby (Intro)": "/files/Lungelwa's Lullaby (Intro)-(1080p25).mp4",
  "Many Are Called": "/files/Many Are Called-(1080p25).mp4",
  "Immortal (Leave Me Alone)": "/files/Immortal (Leave Me Alone)-(1080p25).mp4",
  "Doom's Day (feat. Khaya DoomAKU)": "/files/Doom's Day (feat. Khaya DoomAKU)-(1080p25).mp4",
  "Live & Let Live (feat. Flash Ikumkani & BhutLegend)": "/files/Live & Let Live (feat. Flash Ikumkani & BhutLegend)-(1080p25).mp4",
  "Black Magic (feat. Ntate Stunna & Blow Lepara)": "/files/Black Magic (feat. Ntate Stunna & Blow Lepara)-(1080p25).mp4",
  "Hope Is Not For Sale (feat. Ami Faku)": "/files/Hope Is Not For Sale (feat. Ami Faku)-(1080p25).mp4",
  "Far Cry (feat. Aone King)": "/files/Far Cry (feat. Aone King)-(1080p25).mp4",
  "Warmest Regards (feat. Tasha HendrixX)": "/files/Warmest Regards (feat. Tasha HendrixX)-(1080p25).mp4",
  "Over & Over (feat. CeaZorbantu)": "/files/Over & Over (feat. CeaZorbantu)-(1080p25).mp4",
  "Control (feat. Jay Jody)": "/files/Control (feat. Jay Jody)-(1080p25).mp4",
  "Grey Skies (feat. Lolli Native)": "/files/Grey Skies (feat. Lolli Native)-(1080p25).mp4",
  "Fear": "/files/Fear-(1080p25).mp4",
  "Not Eazy (feat. Harmony Skade)": "/files/Not Eazy (feat. Harmony Skade)-(1080p25).mp4",
  "Cradle to the Grave": "/files/Cradle to the Grave-(1080p25).mp4",
  "Tell Me (feat. Touchline & Tae Africa)": "/files/Tell Me (feat. Touchline & Tae Africa)-(1080p25).mp4",
  "GHOST OF RAY PHIRI": "/files/GHOST OF RAY PHIRI-(1080p25).mp4",
  "NYUKA (THE MESSAGE)": "/files/NYUKA (THE MESSAGE)-(1080p25).mp4",
  "JAKALASH'": "/files/JAKALASH'-(1080p25).mp4",
  "ASHES II ASHES (feat. The Big Hash)": "/files/ASHES II ASHES (feat. THE BIG HASH)-(1080p25).mp4",
  "PHOENIX (FREESTYLE)": "/files/PHOENIX (FREESTYLE)-(1080p25).mp4",
  "SMOKE SCREEN (feat. Zmowa)": "/files/SMOKE SCREEN (feat. ZMOWA)-(1080p25).mp4",
  "WHERE THEY GO?? (feat. JimmyWiz)": "/files/WHERE THEY GO？？ (feat. JIMMYWIZ)-(1080p25).mp4",
  "TESTIMONY (feat. LANDMARQUE)": "/files/TESTIMONY (feat. LANDMARQUE)-(1080p25).mp4",
  "PRAY 4 ME (UNGOYIKI) (feat. Tasha HendrixX)": "/files/PRAY 4 ME (UNGOYIKI) (feat. Tasha HendrixX)-(1080p25).mp4",
  "MHLOBO WAM (feat. Shalati & AGASI NOLITIC)": "/files/MHLOBO WAM (feat. SHALATI & AGASI NOLITIC)-(1080p25).mp4",
  "TIMELESS (feat. Zolani Mahola & Yung Tyran)": "/files/TIMELESS (feat. ZOLANI MAHOLA & YUNG TYRAN)-(1080p25).mp4",
  "MAN ON THE MOON": "/files/MAN ON THE MOON-(1080p25).mp4",
  "STAND IN AWE OF YOU": "/files/STAND IN AWE OF YOU-(1080p25).mp4",
  "CHANCES (feat. Tae Africa)": "/files/CHANCES (feat. TAE AFRICA)-(1080p25).mp4",
  "i know you well": "/files/i know you well-(1080p25).mp4",
  "until tomorrow (feat. Kwesta)": "/files/until tomorrow (feat. Kwesta)-(1080p25).mp4",
  "no regrets (feat. Maggz)": "/files/no regrets (feat. Maggz)-(1080p25).mp4",
  "take it as you may": "/files/take it as you may-(1080p25).mp4",
  "long road (feat. Bronte)": "/files/long road (feat. Bronte)-(1080p25).mp4",
  "r u still down?": "/files/r u still down？-(1080p25).mp4",
  "from (feat. Miles)": "/files/from (feat. Miles)-(1080p25).mp4",
  "page26": "/files/page26-(1080p25).mp4",
  "purple heartz": "/files/purple heartz-(1080p25).mp4",
  "hardknoxx interlude": "/files/hardknoxx interlude-(1080p25).mp4",
  "closing statements": "/files/closing statements-(1080p25).mp4",
  "i am (feat. Kid X & Harmony Skade)": "/files/i am (feat. Kid X & Harmony Skade)-(1080p25).mp4"
};

const coverArtBySlug: Record<string, string> = {
  "the-devilz-playground": "/files/devilz-playground-front.JPG",
  "under-the-sun": "/files/under-the-sun-front.png",
  "cold-waters": "/files/cold-waters-front.JPG",
  "cold-waters-love-eternal": "/files/cold-waters-front.JPG",
  "cold-waters-low-tides-and-lost-tapes": "/files/cold-waters-low-tides-lost-tapes.JPG",
  "son-of-nomsa": "/files/son-ofnomsa-front.JPEG",
  "siphelele-book-i": "/files/siphelele-book-1-front.JPG",
  "siphelele-book-ii": "/files/siphelele-book-2-front.PNG",
  "take-it-as-you-may": "/files/take-it-as-you-may-front.JPG"
};

function track(title: string, duration?: string): Track {
  const mediaFile = trackFiles[title] || null;
  return {
    title,
    duration,
    previewUrl: mediaFile,
    fullTrackBlobKey: mediaFile,
    priceZAR: 15
  };
}

function albumPrice(trackCount: number) {
  return Math.round((trackCount * 10) / 5) * 5;
}

function release(input: Omit<Release, "coverArt" | "downloadFormat" | "downloadSizeMB">): Release {
  return {
    ...input,
    coverArt: coverArtBySlug[input.slug] || null,
    downloadFormat: input.rightsState === "direct" ? "MP4 media files" : "Streaming platforms",
    downloadSizeMB: 0
  };
}

export const catalogue: Release[] = [
  release({
    slug: "the-devilz-playground",
    catalogueCode: "PDO-REC-001",
    title: "The Devil'z Playground",
    format: "album",
    year: "2016",
    label: "Cap City Records",
    rightsState: "external-label",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "PdotO's debut studio album. 19 tracks, 1 hr 26 min.",
    credits: ["℗ 2016 Cap City Records", "Available through streaming platforms"],
    tracks: [
      track("Devil'z Playground (Intro)", "02:56"),
      track("Still Here", "04:49"),
      track("Burn (feat. Red Button)", "04:16"),
      track("Fun with Us (feat. Kid X & Smashis)", "03:48"),
      track("Move Over", "04:28"),
      track("Breathe Easy (feat. Ginger Trill & Melo Moore)", "04:01"),
      track("This Can't Be Life (feat. Kimosabe)", "03:52"),
      track("God Bless the God Blessed", "04:06"),
      track("Forgive 'Em (feat. Blaklez & Percy Mthunzi)", "04:50"),
      track("Letter to Pop", "02:56"),
      track("Long Way to Go (feat. Melina, Ras & Mali D)", "05:53"),
      track("I Don't Care (feat. J.Lawless)", "03:28"),
      track("I Gotta Go (feat. Maggz & Blaklez)", "04:51"),
      track("Drunk Interlude (feat. Angie Santana)", "03:28"),
      track("Breath of Fresh Air (feat. Alexander James)", "04:05"),
      track("On the Edge (feat. J.Smallz)"),
      track("Soaked in Bleach"),
      track("Show Must Go On"),
      track("Move Over [Remix] (feat. DJ Capital, N'veigh, Ginger Trill, Bux, Kwesta & Blaklez)")
    ]
  }),
  release({
    slug: "under-the-sun",
    catalogueCode: "PDO-REC-002",
    title: "Under the Sun",
    format: "album",
    year: "2018",
    label: "CapCity Records / God bless the God blessed Ent.",
    rightsState: "coming-soon",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Second studio album. 17 tracks, 1 hr 17 min.",
    credits: ["℗ CapCity Records / God bless the God blessed Ent.", "Available through streaming platforms"],
    tracks: [
      track("Fly", "04:23"),
      track("UTS (Under the Sun)", "06:18"),
      track("Angels", "05:20"),
      track("Love to Africa", "03:54"),
      track("I Don't Get It (feat. Tamarsha & Mali D)", "03:47"),
      track("Bedroom Tales (feat. Angie Santana)", "03:08"),
      track("Overlooked", "02:06"),
      track("Memories", "03:37"),
      track("Celebrate the Roses (feat. Reason & Delite)", "05:52"),
      track("The Last Ballad (feat. Hakeem Anderson)", "06:00"),
      track("When You're Down (feat. Rea)", "03:45"),
      track("Die Never (feat. M2kane, Captain & Rinnie Pizzle)", "04:40"),
      track("Time Waits for No Man (feat. Donovan Borne)", "04:16"),
      track("Darkness", "06:07"),
      track("The Love Ballad (feat. Melina)", "04:11"),
      track("I'm No Vulture (feat. Thokozile)", "05:45"),
      track("Pholas (feat. The Fraternity, Sbuda Juice, N'veigh & Blaklez)", "04:16")
    ]
  }),
  release({
    slug: "cold-waters",
    catalogueCode: "PDO-REC-003",
    title: "Cold Waters",
    format: "album",
    year: "2020",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Third studio album, released 24 January 2020. 17 tracks, 1 hr 16 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(17),
    projectBlobKey: null,
    tracks: [
      track("Cold Waters Intro", "02:26"),
      track("Kingdom Come (feat. Thokozile)", "04:35"),
      track("Changes", "02:36"),
      track("You Don't Know Me (feat. RAS, Zaddyswag & Linden Mark)", "05:30"),
      track("Idols to Idols (feat. Zubz)", "03:42"),
      track("Y.O.U (Your Only Us) (feat. Jay Claude)", "04:18"),
      track("Don't Believe Her (feat. Khumo Leff)", "03:15"),
      track("Stripes & Swords (feat. Kid X & Big Zulu)", "04:06"),
      track("Black Waters", "05:13"),
      track("Saints & Sinners / Yungwave Interlude", "06:35"),
      track("Long Way", "04:21"),
      track("More Water for the Daughters (feat. Khumo Leff)", "04:34"),
      track("We Found Love (feat. PowerOf2)", "02:55"),
      track("Still Waters", "05:06"),
      track("Get Mine (feat. Fuego Phoenix)", "06:18"),
      track("Dear God", "05:47"),
      track("Stage Fright (feat. Sky Nomonde)", "05:05")
    ]
  }),
  release({
    slug: "cold-waters-love-eternal",
    catalogueCode: "PDO-REC-004",
    title: "Cold Waters (Love Eternal)",
    format: "album",
    year: "2020",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Fourth studio album, released 24 April 2020. 12 tracks, 44 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(12),
    projectBlobKey: null,
    tracks: [
      track("Above Water", "02:40"),
      track("Mercy", "02:53"),
      track("Waiting (feat. Fuego Phoenix)", "03:40"),
      track("For Less", "02:47"),
      track("Gold (feat. Blaklez & Jacqueline)", "05:42"),
      track("Over You (feat. Don Trozo & RAE.chil)", "05:36"),
      track("Can't Fight (feat. RAE.chil)", "05:20"),
      track("Prisoner (feat. Tyrone)", "02:58"),
      track("What More Can I Say", "03:34"),
      track("You Win Some You Lose Some (feat. Angie Santana)", "04:30"),
      track("Beneath Water", "00:53"),
      track("Just One Wish", "03:42")
    ]
  }),
  release({
    slug: "cold-waters-low-tides-and-lost-tapes",
    catalogueCode: "PDO-REC-005",
    title: "Cold Waters: Low Tides and Lost Tapes",
    format: "album",
    year: "2021",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Released 12 March 2021. 10 tracks, 38 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(10),
    projectBlobKey: null,
    tracks: [
      track("Take Flight"),
      track("Top of the Hill (feat. Mr. Brown & CK the Dj)"),
      track("Prayin' Hxndz (feat. Ceazor)"),
      track("Follow (feat. PH Raw X & RAS)"),
      track("Lost VoiceMxail"),
      track("For You (feat. Rae.Chil)"),
      track("Close"),
      track("Like White Doves (feat. MsNthabi & Reverb360)"),
      track("My Last 20 (feat. Percy Mthunzi)"),
      track("Hallelujah (feat. Kea Zawade)")
    ]
  }),
  release({
    slug: "son-of-nomsa",
    catalogueCode: "PDO-REC-006",
    title: "Son of Nomsa",
    format: "album",
    year: "2023",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Released 10 March 2023. 13 tracks, 44 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(13),
    projectBlobKey: null,
    tracks: [
      track("Leviticus Freestyle"),
      track("Nah Fam (feat. CeaZorbantu, YoungstaCPT & Khumo Leff)"),
      track("YDKM II (feat. Mali D)"),
      track("Need Somebody (feat. CeaZorbantu)"),
      track("Heaven's Gate"),
      track("God Like"),
      track("God Is On Our Side (feat. IMP THA DON)"),
      track("Exodus"),
      track("Moments"),
      track("Nomsa Skit"),
      track("Son of Nomsa"),
      track("Pray (feat. Harmony Skade)", "03:55"),
      track("Glory (Bonus)", "03:03")
    ]
  }),
  release({
    slug: "siphelele-book-i",
    catalogueCode: "PDO-REC-007",
    title: "SIPHELELE: BOOK I",
    format: "album",
    year: "2024",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Released 23 February 2024. First half of the double album SIPHELELE. 16 tracks, 53 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(16),
    projectBlobKey: null,
    tracks: [
      track("Lungelwa's Lullaby (Intro)"),
      track("Many Are Called"),
      track("Immortal (Leave Me Alone)"),
      track("Doom's Day (feat. Khaya DoomAKU)"),
      track("Live & Let Live (feat. Flash Ikumkani & BhutLegend)"),
      track("Black Magic (feat. Ntate Stunna & Blow Lepara)"),
      track("Hope Is Not For Sale (feat. Ami Faku)"),
      track("Far Cry (feat. Aone King)"),
      track("Warmest Regards (feat. Tasha HendrixX)"),
      track("Over & Over (feat. CeaZorbantu)"),
      track("Control (feat. Jay Jody)"),
      track("Grey Skies (feat. Lolli Native)"),
      track("Fear"),
      track("Not Eazy (feat. Harmony Skade)"),
      track("Cradle to the Grave"),
      track("Tell Me (feat. Touchline & Tae Africa)")
    ]
  }),
  release({
    slug: "siphelele-book-ii",
    catalogueCode: "PDO-REC-008",
    title: "SIPHELELE: BOOK II",
    format: "album",
    year: "2025",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Released 21 February 2025. Second half of the double album SIPHELELE. 14 tracks, 45 min.",
    credits: ["℗ God bless the God blessed Ent.", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(14),
    projectBlobKey: null,
    tracks: [
      track("GHOST OF RAY PHIRI", "02:49"),
      track("NYUKA (THE MESSAGE)", "04:48"),
      track("JAKALASH'", "02:53"),
      track("ASHES II ASHES (feat. The Big Hash)", "02:58"),
      track("PHOENIX (FREESTYLE)", "02:17"),
      track("SMOKE SCREEN (feat. Zmowa)", "03:14"),
      track("WHERE THEY GO?? (feat. JimmyWiz)", "03:06"),
      track("TESTIMONY (feat. LANDMARQUE)", "02:38"),
      track("PRAY 4 ME (UNGOYIKI) (feat. Tasha HendrixX)", "03:29"),
      track("MHLOBO WAM (feat. Shalati & AGASI NOLITIC)", "02:41"),
      track("TIMELESS (feat. Zolani Mahola & Yung Tyran)", "04:07"),
      track("MAN ON THE MOON", "03:41"),
      track("STAND IN AWE OF YOU", "02:50"),
      track("CHANCES (feat. Tae Africa)", "04:23")
    ]
  }),
  release({
    slug: "take-it-as-you-may",
    catalogueCode: "PDO-REC-009",
    title: "Take it As You May",
    format: "album",
    year: "2026",
    label: "God bless the God blessed Ent.",
    rightsState: "direct",
    externalUrl: "https://music.apple.com/us/artist/pdoto/640037749",
    description: "Latest studio album, released 8 May 2026. 12 tracks, 34 min.",
    credits: ["℗ God bless the God blessed Ent.", "Featured release", "Available through streaming platforms"],
    projectPriceZAR: albumPrice(12),
    projectBlobKey: null,
    tracks: [
      track("i know you well", "03:14"),
      track("until tomorrow (feat. Kwesta)", "02:49"),
      track("no regrets (feat. Maggz)", "02:38"),
      track("take it as you may", "02:35"),
      track("long road (feat. Bronte)", "03:16"),
      track("r u still down?", "03:18"),
      track("from (feat. Miles)", "03:06"),
      track("page26", "02:42"),
      track("purple heartz", "03:11"),
      track("hardknoxx interlude", "02:10"),
      track("closing statements", "02:00"),
      track("i am (feat. Kid X & Harmony Skade)", "03:16")
    ]
  })
];

export const visibleCatalogue = catalogue.filter((release) => release.rightsState !== "unavailable");
export const publicCatalogue = visibleCatalogue;
export const featuredRelease = getRelease("take-it-as-you-may") || visibleCatalogue[visibleCatalogue.length - 1];

export function getRelease(slug: string) {
  return catalogue.find((releaseItem) => releaseItem.slug === slug);
}

export function canPurchase(releaseItem: Release) {
  return releaseItem.rightsState === "direct";
}

export function hasUploadedAudio(releaseItem: Release) {
  return releaseItem.tracks.some((trackItem) => trackItem.fullTrackBlobKey);
}

export function canCheckout(releaseItem: Release) {
  return canPurchase(releaseItem) && hasUploadedAudio(releaseItem);
}

export function publicRelease(releaseItem: Release): Release {
  const { catalogueCode, ...releaseWithoutCode } = releaseItem;
  return releaseWithoutCode;
}
