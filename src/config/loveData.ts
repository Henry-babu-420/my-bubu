/**
 * ============================================================================
 * A QUIET CINEMA — CENTRAL CONTENT & PERSONALIZATION CONFIG
 * ============================================================================
 * Edit ONLY this file to customize names, special dates, passcode settings,
 * captions, Polaroid handwritten notes, and your letter in 10 seconds.
 */

export interface DevelopingFrame {
  id: string;
  src: string;
  frameLabel: string;
  chapterTitle: string;
  line: string;
  exposureTag: string;
  objectPosition: string;
}

export interface PolaroidMemory {
  id: string;
  src: string;
  frameCode: string;
  frontCaption: string;
  backNote: string;
  backDate: string;
  objectPosition: string;
}

// ----------------------------------------------------------------------------
// 1. NAMES, DATE & OPTIONAL SECRET PASSCODE
// ----------------------------------------------------------------------------
const HER_NAME = 'Riya';
const YOUR_NAME = 'Jeet';
const OUR_DATE = '5 May 2024';

export const loveData = {
  herName: HER_NAME,
  yourName: YOUR_NAME,
  specialDate: OUR_DATE,

  // Optional Mystery Lock:
  // Keep disabled for smooth opening; secretPin "0505" can be enabled anytime
  // by toggling `enablePasscode` to `true`.
  enablePasscode: false,
  secretPin: '0505',
  passcodePrompt: 'Enter our 4-digit memory code',
  passcodeError: 'Not quite that date — try again.',

  // --------------------------------------------------------------------------
  // 2. AUDIO & CASSETTE DOCK
  // --------------------------------------------------------------------------
  audioPath: '/audio/tu-hi-re.mp3',
  songTitle: 'Tu Hi Re • 1995',
  targetVolume: 0.75,

  // --------------------------------------------------------------------------
  // 3. SCENE 0 — DARKROOM GATE
  // --------------------------------------------------------------------------
  gateMeta: 'SIDE A • FOR RIYA',
  gateArchiveTag: '35MM REEL • PRIVATE PRINT',
  gateQuote: 'Kuch baatein text par nahi likhi jaati...',
  gateButtonLabel: 'HOLD TO DEVELOP',
  gateHoldHint: 'Keep holding gently...',

  // --------------------------------------------------------------------------
  // 4. SCENE 1 — HERO CURTAIN REVEAL (107518.jpg)
  // --------------------------------------------------------------------------
  hero: {
    src: '/images/107518.jpg',
    alt: 'Riya in pink ethnic suit with jhumkas, red bindi, and soft smile',
    monoTag: 'REEL 01 — RIYA',
    captionBeforeItalic: 'Riya, woh muskaan jisme mera poora ',
    captionItalicWord: 'sukoon',
    captionAfterItalic: ' basta hai.',
    scrollCue: 'Scroll slowly',
    objectPosition: '50% 18%',
  },

  // --------------------------------------------------------------------------
  // 5. SCENE 2 — DARKROOM DEVELOPING SEQUENCE
  // --------------------------------------------------------------------------
  developingSectionTag: 'DARKROOM BATH • 35MM CONTACT SHEET',
  developingSectionTitle: 'Frames that stayed with me',
  developingFrames: [
    {
      id: 'quiet-peace',
      src: '/images/107520.jpg',
      frameLabel: 'FRAME 02 / 08',
      chapterTitle: 'Quiet Peace',
      line: 'Sukoon agar koi chehra hota, toh bilkul aisa dikhta.',
      exposureTag: 'ISO 400 • F/1.8',
      objectPosition: '50% 28%',
    },
    {
      id: 'golden-candid',
      src: '/images/107517.jpg',
      frameLabel: 'FRAME 03 / 08',
      chapterTitle: 'Golden Candid',
      line: 'Ordinary si shaam bhi tumhari hansi se yaadgaar ban jaati hai.',
      exposureTag: 'DAYLIGHT • CANDID',
      objectPosition: '50% 16%',
    },
    {
      id: 'poetic-gaze',
      src: '/images/107516.jpg',
      frameLabel: 'FRAME 04 / 08',
      chapterTitle: 'Poetic Gaze',
      line: 'Tumhare dekhne ka andaaz bhi kisi purani ghazal jaisa lagta hai.',
      exposureTag: 'REEL 35MM • STILL',
      objectPosition: '50% 20%',
    },
    {
      id: 'playful-side',
      src: '/images/107521.jpg',
      frameLabel: 'FRAME 05 / 08',
      chapterTitle: 'Playful Side',
      line: 'Aur yeh natkhat wala roop? Sabse asli, sabse pyaara.',
      exposureTag: 'KODAK WARM • 90S',
      objectPosition: '50% 14%',
    },
  ] satisfies DevelopingFrame[],

  // --------------------------------------------------------------------------
  // 6. SCENE 3 — INTERACTIVE 3D POLAROID STACK (107519.jpg is top card)
  // --------------------------------------------------------------------------
  polaroidSectionTag: 'HANDHELD PRINTS • SIDE B',
  polaroidSectionTitle: 'Keep these close',
  polaroidHint: 'Tap card to flip • Swipe for next',
  polaroids: [
    {
      id: 'real-us',
      src: '/images/107519.jpg',
      frameCode: 'PRINT 01 / 05 • REAL US',
      frontCaption: 'Just us — no filter.',
      backNote:
        'Hamari sabse real aur favourite photo. Koi filter nahi, bas tumhari hansi aur mere chehre ka sukoon. 5 May 2024 se ab tak ki sabse pyari aadat.',
      backDate: '5 May 2024 • Real Us',
      objectPosition: '50% 22%',
    },
    {
      id: 'cinematic-dream',
      src: '/images/107522.jpg',
      frameCode: 'PRINT 02 / 05 • NIGHT FRAME',
      frontCaption: 'City lights, quiet night.',
      backNote:
        'Raat ki roshni aur ek filmy sa sapna — par sach kahoon, is frame se zyada khoobsurat toh hamari asli kahani hai.',
      backDate: 'Night Rooftop • Side A',
      objectPosition: '50% 10%',
    },
    {
      id: 'heroine-grace',
      src: '/images/107518.jpg',
      frameCode: 'PRINT 03 / 05 • ARCHIVE',
      frontCaption: '90s heroine grace.',
      backNote:
        'Yeh jhumke, laal bindi, aur nazrein neeche karke woh halki si muskaan... bilkul kisi 90s film ke pehle scene jaisi.',
      backDate: 'Reel 01 • Soft Light',
      objectPosition: '50% 18%',
    },
    {
      id: 'quiet-peace-card',
      src: '/images/107520.jpg',
      frameCode: 'PRINT 04 / 05 • STILLNESS',
      frontCaption: 'Eyes closed, calm heart.',
      backNote:
        'Bas itna hi maangta hoon — jab bhi aankhein band karo, tumhare chehre par yahi shaant si muskaan rahe.',
      backDate: 'Quiet Peace • 1995 Mood',
      objectPosition: '50% 28%',
    },
    {
      id: 'golden-candid-card',
      src: '/images/107517.jpg',
      frameCode: 'PRINT 05 / 05 • SUNLIGHT',
      frontCaption: 'Ordinary made gold.',
      backNote:
        'Duniya ki bheed mein bhi sabse alag aur sabse seedhi si roshni. Tumhari hansi din bana deti hai, Riya.',
      backDate: 'Golden Candid • Unposed',
      objectPosition: '50% 16%',
    },
  ] satisfies PolaroidMemory[],

  // --------------------------------------------------------------------------
  // 7. SCENE 4 — SCRATCH FOIL SECRET + PURE SURPRISE KEEPSAKE (107110.jpg)
  // --------------------------------------------------------------------------
  scratch: {
    sectionTag: 'SEALED MEMORY • SILVER FOIL',
    prompt: 'Scratch softly with your finger',
    revealedMessage:
      '5 May 2024 ko sirf ek mulaqaat nahi hui thi, Riya — mujhe apna sabse pyaara saathi mila tha. Chahe waqt kaisa bhi aaye, Jeet hamesha tumhare saath hai.',
    signature: '— Jeet',
  },
  surpriseFrame: {
    src: '/images/107110.jpg',
    tag: 'REEL 08 — SOFT FOREVER',
    caption:
      'Itni hi masoom, saaf aur sacchi... humari yaadein aur tumhari hansi hamesha aisi hi bani rahe.',
    objectPosition: '50% 30%',
  },

  // --------------------------------------------------------------------------
  // 8. SCENE 5 — UNFOLDING HANDMADE LETTER
  // --------------------------------------------------------------------------
  letter: {
    sectionTag: 'HANDWRITTEN NOTE • VINTAGE CREAM',
    sealedLabel: 'For Riya',
    openButtonLabel: 'Open the letter',
    closeButtonLabel: 'Fold letter',
    dateLine: '5 May 2024 — Always',
    salutation: 'Riya,',
    paragraphs: [
      '5 May 2024 — shayad us din mujhe bhi andaza nahi tha ki ek chhoti si shuruat meri zindagi ka itna khoobsurat hissa ban jayegi. Us din ke baad se bahut kuch aasaan, thoda halka, aur kaafi apna-sa lagne laga.',
      'Mujhe tumhari sirf badi baatein hi nahi, balki woh chhoti-chhoti cheezein bhi yaad rehti hain — tumhara bina soche hans dena, chashme ke peeche se woh shant si nazar, aur kabhi bilkul bachon jaisa natkhat ban jaana. Sach kahoon toh mujhe sabse zyada pasand woh sukoon hai jo tumhare aas-paas milta hai.',
      'Yeh chhoti si website maine isliye nahi banayi ki kuch bada dikha sakoon, bas isliye ki jab bhi tumhara mann thoda bhaari ho ya kisi din khud par thoda kam bharosa ho, toh tum yahan aakar dekh sako ki koi hai jiske liye tumhari ek muskaan bahut maayne rakhti hai.',
      'Main hamesha perfect nahi raha hunga, aur aage bhi galtiyan ho sakti hain — par ek cheez jo main dil se keh sakta hoon, woh yeh hai ki mera saath, meri fikr, aur tumhare liye meri jagah kabhi kam nahi hogi.',
    ],
    signOff: 'Hamesha tumhara,',
    signatureName: 'Jeet',
  },

  // --------------------------------------------------------------------------
  // 9. SCENE 6 — FINALE HEARTBEAT KEEPSAKE TICKET
  // --------------------------------------------------------------------------
  finale: {
    preTitle: 'One last thing before the credits roll...',
    holdLabel: 'HOLD FOR MY PROMISE',
    ticketTag: 'ADMIT TWO • FOREVER',
    ticketKicker: 'PRIVATE SCREENING • 35MM ARCHIVE',
    ticketTitle: 'Riya & Jeet',
    ticketSince: 'Since 5 May 2024',
    ticketSeat: 'ROW A • SEATS 01 & 02',
    ticketSerial: 'NO. 1995-08',
    ticketNote:
      'Iska screenshot lekar mujhe bhej dena — ek favourite treat aur lambi walk meri taraf se.',
    replayLabel: 'Replay Reel',
  },
};
