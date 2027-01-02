/* ============================================
   IPPL — matches-data.js
   ⚡ YEH FILE HAR MATCH KE BAAD EDIT KARO ⚡

   Har match khatam hone ke baad, ek naya object
   MATCHES array mein sabse UPAR (start mein) add karo.
   Player ka naam EXACTLY wahi likho jo script.js ke
   PLAYERS array mein hai (spelling match honi chahiye).

   Agar koi player us match mein bowling nahi kar raha
   tha, toh wickets/overs/runsGiven ko 0 hi rehne do.
   Agar batting nahi ki, runs/balls 0 rehne do.
   Catch nahi liya ya run-out nahi kiya toh catches/
   runOuts ko 0 hi rehne do.

   Har match object mein ek "scores" field bhi hai — dono team
   ke final totals (extras milaake, isliye batters ke runs ke
   exact sum se match nahi karega, aur woh normal hai). Winner
   banner isi se decide hota hai — jis team ka score zyada,
   wahi winner ban ke celebrate hota hai.

   ⚠️ Kam se kam pichhle 3 din ke matches yahan hamesha
   maujood rehne chahiye — purane matches delete mat karo,
   sirf naye upar add karte jao. Isse Match Center mein
   history dekhi ja sakti hai aur Orange/Purple Cap sahi
   season data se calculate hote hain.

   ⚠️ Har match ka "id" UNIQUE hona chahiye (m13, m14, ...).

   📁 records.html ("Past Records" page) bhi isi array se
   seedha date-wise list banata hai — koi extra kaam nahi,
   bas yahan match add karo aur woh wahan apne aap dikhega.
   ============================================ */

const MATCHES = [
  {
    id: "m25",
    date: "2027-01-02",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 56, "Royal Challengers": 60 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Obstructing the field ka wicket bowler ke count mein nahi judta (Pankaj, 4.3 ov).
      // Aniket ke 2.5 ov = 2.83 overs.
      { name: "Devansh Bhaiya", runs: 0, balls: 1, wickets: 1, overs: 2, runsGiven: 9, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 7, balls: 7, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 0, balls: 1, wickets: 0, overs: 3, runsGiven: 23, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 44, balls: 51, wickets: 0, overs: 2.83, runsGiven: 28, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar", runs: 2, balls: 12, wickets: 2, overs: 2, runsGiven: 15, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 35, balls: 18, wickets: 0, overs: 2, runsGiven: 8, catches: 1, runOuts: 0 },
      { name: "Pankaj Bhaiya", runs: 1, balls: 3, wickets: 0, overs: 3, runsGiven: 18, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 14, balls: 16, wickets: 1, overs: 3, runsGiven: 15, catches: 1, runOuts: 0 }
    ]
  },

   {
  id: "m24",
  date: "2027-01-01",
  label: "Royal Challengers vs Kings",
  scores: {
    "Royal Challengers": 54,
    "Kings": 54
  },
  result: "Kings won via Super Over",
  superOver: {
    Kings: {
      score: "5/0",
      batting: [
        { name: "YUG", runs: 5, balls: 2, status: "Not Out" }
      ],
      bowler: "Aniket Chaudhary",
      balls: [4, 1]
    },
    "Royal Challengers": {
      score: "4/1",
      batting: [
        { name: "Chirag Bhaiya", runs: 0, balls: 1, status: "Run Out" },
        { name: "Aniket Chaudhary", runs: 4, balls: 5, status: "Not Out" }
      ],
      bowler: "Rudra Chaudhary",
      runOutBy: "Rudra Chaudhary",
      balls: ["W", 1, 1, 1, 1, 0]
    }
  },
  players: [
    { name: "Rajeev Kumar", runs: 19, balls: 29, wickets: 0, overs: 1, runsGiven: 14, catches: 0, runOuts: 0 },
    { name: "YUG", runs: 11, balls: 11, wickets: 0, overs: 3, runsGiven: 17, catches: 0, runOuts: 0 },
    { name: "Rudra Chaudhary", runs: 12, balls: 10, wickets: 1, overs: 5, runsGiven: 18, catches: 0, runOuts: 1 },
    { name: "Pankaj Bhaiya", runs: 0, balls: 1, wickets: 0, overs: 1, runsGiven: 5, catches: 0, runOuts: 0 },
    { name: "Ganja", runs: 1, balls: 4, wickets: 0, overs: 1, runsGiven: 14, catches: 0, runOuts: 0 },
    { name: "Aniket Chaudhary", runs: 26, balls: 31, wickets: 1, overs: 3, runsGiven: 15, catches: 0, runOuts: 0 },
    { name: "Chirag Bhaiya", runs: 13, balls: 18, wickets: 1, overs: 3.33, runsGiven: 17, catches: 0, runOuts: 1 },
    { name: "Devansh Bhaiya", runs: 1, balls: 8, wickets: 0, overs: 1, runsGiven: 8, catches: 0, runOuts: 0 }
  ]
},
   
  {
    id: "m23",
    date: "2026-12-31",
    label: "Royal Challengers vs Kings",
    scores: { "Royal Challengers": 50, "Kings": 72 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja.
      // Correction: Ashish 2 wickets aur Aniket 2 wickets (scorecard mein 3 aur 1).
      // Devansh ne dono teams se batting aur bowling ki: 0 (1) + 2 (12), 2 ov + 1 ov.
      // Rudra ke 3.3 ov = 3.5 overs, Ashish ke 3.4 ov = 3.67 overs.
      { name: "Yogi Ashish", runs: 19, balls: 21, wickets: 3, overs: 3.4, runsGiven: 25, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 23, balls: 15, wickets: 2, overs: 3, runsGiven: 18, catches: 1, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 16, balls: 21, wickets: 0, overs: 1, runsGiven: 2, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 2, balls: 13, wickets: 0, overs: 3, runsGiven: 19, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 13, balls: 17, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 9, balls: 10, wickets: 2, overs: 4, runsGiven: 35, catches: 2, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 15, balls: 14, wickets: 2, overs: 3.5, runsGiven: 23, catches: 1, runOuts: 0 }
    ]
  },
  {
    id: "m22",
    date: "2026-12-30",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 66, "Royal Challengers": 37 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Correction: Rudra 9 (13) aur YUG 19 (21) (scorecard mein 21 (20) aur 9 (12) tha).
      // Rudra ke 1.5 ov = 1.83 overs.
      { name: "Rajeev Kumar", runs: 13, balls: 18, wickets: 1, overs: 1, runsGiven: 5, catches: 0, runOuts: 1 },
      { name: "YUG", runs: 19, balls: 21, wickets: 1, overs: 2, runsGiven: 7, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 9, balls: 13, wickets: 1, overs: 1.83, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 9, balls: 12, wickets: 0, overs: 1, runsGiven: 9, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 10, balls: 11, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish", runs: 4, balls: 7, wickets: 1, overs: 4, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 15, balls: 13, wickets: 0, overs: 2, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 1, balls: 4, wickets: 0, overs: 4, runsGiven: 34, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m21",
    date: "2026-12-29",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 34, "Royal Challengers": 35 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Ashish ke 3.2 ov = 3.33 overs. Ashish aur Aniket retired hurt.
      { name: "Rajeev Kumar", runs: 6, balls: 13, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 0, balls: 3, wickets: 0, overs: 2, runsGiven: 7, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 3, balls: 6, wickets: 0, overs: 1, runsGiven: 7, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya", runs: 0, balls: 3, wickets: 0, overs: 2, runsGiven: 18, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 15, balls: 25, wickets: 1, overs: 2, runsGiven: 10, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish", runs: 17, balls: 19, wickets: 3, overs: 3.33, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 6, balls: 12, wickets: 1, overs: 2, runsGiven: 4, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 1, balls: 3, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 2, balls: 3, wickets: 1, overs: 2, runsGiven: 6, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m20",
    date: "2026-12-28",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 38, "Royal Challengers": 26 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Devansh ne dono teams se batting ki: 1 (6) + 0 (1). Pankaj ke 1.2 ov = 1.33 overs.
      { name: "Rajeev Kumar", runs: 0, balls: 3, wickets: 1, overs: 1, runsGiven: 6, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya", runs: 16, balls: 12, wickets: 1, overs: 1.33, runsGiven: 3, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 5, balls: 6, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 1, balls: 7, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 2, balls: 5, wickets: 2, overs: 3, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 3, balls: 10, wickets: 1, overs: 1, runsGiven: 8, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish", runs: 6, balls: 15, wickets: 1, overs: 2, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 1, balls: 2, wickets: 2, overs: 1, runsGiven: 9, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 7, balls: 7, wickets: 1, overs: 1, runsGiven: 8, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m19",
    date: "2026-12-27",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 72, "Royal Challengers": 72 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      { name: "Aniket Chaudhary", runs: 41, balls: 30, wickets: 1, overs: 3, runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 16, balls: 22, wickets: 0, overs: 3, runsGiven: 29, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 3, balls: 6, wickets: 0, overs: 1, runsGiven: 5, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish", runs: 2, balls: 2, wickets: 1, overs: 3, runsGiven: 18, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 31, balls: 21, wickets: 0, overs: 1, runsGiven: 14, catches: 1, runOuts: 0 },
      { name: "Pankaj Bhaiya", runs: 23, balls: 21, wickets: 0, overs: 3, runsGiven: 25, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 6, balls: 15, wickets: 1, overs: 5, runsGiven: 28, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar", runs: 2, balls: 4, wickets: 0, overs: 1, runsGiven: 5, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m18",
    date: "2026-12-26",
    label: "Royal Challengers vs Kings",
    scores: { "Royal Challengers": 53, "Kings": 28 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Ashish ke 2.3 ov = 2.5 overs, Rajeev ke 1.5 ov = 1.83 overs.
      { name: "Chirag Bhaiya", runs: 27, balls: 37, wickets: 2, overs: 2, runsGiven: 9, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 12, balls: 10, wickets: 0, overs: 1, runsGiven: 6, catches: 1, runOuts: 0 },
      { name: "Yogi Ashish", runs: 5, balls: 4, wickets: 2, overs: 2.5, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 1, balls: 2, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 4, balls: 4, wickets: 3, overs: 3, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 9, balls: 13, wickets: 0, overs: 2, runsGiven: 6, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar", runs: 5, balls: 6, wickets: 0, overs: 1.83, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 2, balls: 11, wickets: 0, overs: 2, runsGiven: 18, catches: 0, runOuts: 1 }
    ]
  },
  {
    id: "m17",
    date: "2026-12-25",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 44, "Royal Challengers": 45 },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Avi" = Ganja, "Rajeev Uncle" = Rajeev Kumar.
      // Devansh ne dono teams se batting ki: 0 (1) + 9 (14). Rudra ke 4.5 ov = 4.83 overs.
      { name: "Rudra Chaudhary", runs: 4, balls: 2, wickets: 3, overs: 4.83, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 17, balls: 12, wickets: 1, overs: 2, runsGiven: 8, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya", runs: 14, balls: 13, wickets: 0, overs: 1, runsGiven: 6, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar", runs: 1, balls: 2, wickets: 0, overs: 2, runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya", runs: 9, balls: 15, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish", runs: 5, balls: 12, wickets: 3, overs: 3, runsGiven: 27, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 13, balls: 19, wickets: 0, overs: 2, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya", runs: 8, balls: 10, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Ganja", runs: 2, balls: 4, wickets: 0, overs: 0, runsGiven: 0, catches: 1, runOuts: 1 }
    ]
  },
  {
    id: "m16",
    date: "2026-12-24",
    label: "Kings vs Royal Challengers",
    scores: { "Kings": 63, "Royal Challengers": 57 },
    players: [
      { name: "Pankaj Bhaiya", runs: 53, balls: 45, wickets: 1, overs: 3, runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar", runs: 3, balls: 11, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary", runs: 1, balls: 2, wickets: 0, overs: 3, runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "YUG", runs: 1, balls: 2, wickets: 1, overs: 4, runsGiven: 23, catches: 0, runOuts: 1 },
      { name: "Ganja", runs: 14, balls: 22, wickets: 0, overs: 0, runsGiven: 0, catches: 0, runOuts: 1 },
      { name: "Chirag Bhaiya", runs: 13, balls: 21, wickets: 1, overs: 2, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 19, balls: 15, wickets: 1, overs: 4, runsGiven: 17, catches: 1, runOuts: 0 },
      { name: "Yogi Ashish", runs: 0, balls: 2, wickets: 0, overs: 4, runsGiven: 30, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m15",
    date: "2026-11-12",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 54,
      "Kings": 56
    },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Rajeev Uncle" = Rajeev Kumar,
      // "Rudra" = Rudra Chaudhary. Scorecard ka "Ashish" (Kings) = asli Hardik Swami,
      // "Sachin" = Ganja (new player). Scorecard ka "Hardik" (RC) = Yogi Ashish (naam swap).
      // Hardik Swami, Rajeev, Devansh, Yug, Ganja retired hurt. Yug ke 2 run outs (Chirag + Yogi Ashish).
      { name: "Aniket Chaudhary", runs: 20, balls: 26, wickets: 0, overs: 3, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 7,  balls: 10, wickets: 1, overs: 1, runsGiven: 6,  catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 14, balls: 20, wickets: 0, overs: 3, runsGiven: 22, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 10, balls: 13, wickets: 0, overs: 3, runsGiven: 15, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 9,  balls: 13, wickets: 1, overs: 3, runsGiven: 15, catches: 0, runOuts: 2 },
      { name: "Devansh Bhaiya",   runs: 7,  balls: 12, wickets: 0, overs: 1, runsGiven: 5,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 11, balls: 12, wickets: 1, overs: 2, runsGiven: 11, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 1,  wickets: 0, overs: 1, runsGiven: 2,  catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 0,  balls: 3,  wickets: 0, overs: 2, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Ganja",            runs: 6,  balls: 11, wickets: 0, overs: 1, runsGiven: 8,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m14",
    date: "2026-11-10",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 35,
      "Kings": 63
    },
    players: [
      // Gully Crix scorecard: "Sonu" = Chirag Bhaiya, "Rajeev Uncle" = Rajeev Kumar,
      // "Rudra" = Rudra Chaudhary. Rudra retired hurt (19 off 24).
      // Yug's 1.5 ov = 1.83 overs. Aniket run out Devansh (1 run out).
      { name: "Aniket Chaudhary", runs: 9,  balls: 12, wickets: 1, overs: 4,    runsGiven: 24, catches: 0, runOuts: 1 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 1,  wickets: 0, overs: 3,    runsGiven: 18, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 20, balls: 16, wickets: 0, overs: 3,    runsGiven: 21, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 19, balls: 24, wickets: 0, overs: 2,    runsGiven: 9,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 14, balls: 13, wickets: 3, overs: 1.83, runsGiven: 7,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 11, balls: 24, wickets: 0, overs: 1,    runsGiven: 19, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m13",
    date: "2026-11-06",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 33,
      "Kings": 48
    },
    players: [
      // Gully Crix scorecard: "Rudra" = Rudra Chaudhary, "Rajeev Uncle" = Rajeev Kumar,
      // "Ashish" = Yogi Ashish. Hardik retired out (0 off 0).
      { name: "Aniket Chaudhary", runs: 8,  balls: 16, wickets: 1, overs: 3, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 9,  balls: 8,  wickets: 1, overs: 2, runsGiven: 15, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 27, balls: 27, wickets: 1, overs: 4, runsGiven: 11, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 5,  balls: 8,  wickets: 0, overs: 2, runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 7,  balls: 8,  wickets: 0, overs: 2, runsGiven: 6,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 8,  balls: 24, wickets: 1, overs: 2, runsGiven: 16, catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m12",
    date: "2026-11-05",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    // ⚡ Team totals (includes extras/wides etc., so they won't always
    // exactly equal the sum of listed batters) — used for the Winner banner.
    scores: {
      "Royal Challengers": 67,
      "Kings": 30
    },
    players: [
      // name must match PLAYERS[].name in script.js exactly
      // Note: "Sonu" in the Gully Crix scorecard = Chirag Bhaiya, "Rajeev Uncle" = Rajeev Kumar
      // (naming mix-up, same as earlier matches). Sonu's 1.2 ov = 1.33 overs.
      { name: "Aniket Chaudhary", runs: 21, balls: 18, wickets: 2, overs: 3,    runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 6,  balls: 15, wickets: 0, overs: 1,    runsGiven: 8,  catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 12, balls: 21, wickets: 1, overs: 1.33, runsGiven: 5,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 10, balls: 6,  wickets: 1, overs: 1,    runsGiven: 1,  catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 23, balls: 27, wickets: 0, overs: 4,    runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 4,  balls: 6,  wickets: 0, overs: 2,    runsGiven: 12, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 0,  balls: 5,  wickets: 0, overs: 3,    runsGiven: 35, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 0,  balls: 1,  wickets: 1, overs: 1,    runsGiven: 4,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m11",
    date: "2026-08-12",
    label: "Aniket Giant's vs Rudra Challengers",
    ground: "Home Gully Ground",
    scores: {
      "Aniket Giant's": 61,
      "Rudra Challengers": 52
    },
    players: [
      // Note: 10 runs and 18 balls moved from Tejas's line to Chirag
      // Bhaiya's per correction (Tejas: 4/5, Chirag Bhaiya: +10 runs/+18 balls).
      { name: "Aniket Chaudhary", runs: 22, balls: 24, wickets: 1, overs: 2,   runsGiven: 14, catches: 0, runOuts: 1 },
      { name: "Hardik Swami",     runs: 5,  balls: 6,  wickets: 0, overs: 2.5, runsGiven: 21, catches: 1, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 18, balls: 24, wickets: 2, overs: 3,   runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 1,  balls: 7,  wickets: 0, overs: 1,   runsGiven: 3,  catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 0,  balls: 4,  wickets: 0, overs: 4,   runsGiven: 26, catches: 0, runOuts: 0 },
      { name: "Tejas",            runs: 4,  balls: 5,  wickets: 1, overs: 3,   runsGiven: 15, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 29, balls: 31, wickets: 0, overs: 2,   runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 8,  balls: 11, wickets: 0, overs: 1,   runsGiven: 4,  catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0,   runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 0,  wickets: 0, overs: 0,   runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 0,  balls: 0,  wickets: 0, overs: 0,   runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Sachin Bhaiya",    runs: 0,  balls: 0,  wickets: 0, overs: 0,   runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Kartik",           runs: 0,  balls: 0,  wickets: 0, overs: 0,   runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m10",
    date: "2026-08-09",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 50,
      "Kings": 51
    },
    players: [
      // Note: the over originally shown under Atharv's name was actually
      // bowled by Devansh Bhaiya — merged into his bowling line (2.0 ov, 6 runs, 1 wkt).
      { name: "Chirag Bhaiya",    runs: 32, balls: 56, wickets: 1, overs: 1.67, runsGiven: 12, catches: 0, runOuts: 0 },
      { name: "Sachin Bhaiya",    runs: 0,  balls: 1,  wickets: 0, overs: 1,    runsGiven: 12, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 3,  balls: 5,  wickets: 0, overs: 3,    runsGiven: 19, catches: 1, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 2,  balls: 2,  wickets: 0, overs: 1,    runsGiven: 8,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 11, balls: 12, wickets: 1, overs: 2,    runsGiven: 8,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 7,  balls: 5,  wickets: 1, overs: 2,    runsGiven: 6,  catches: 1, runOuts: 0 },
      { name: "Atharv",           runs: 0,  balls: 7,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 21, balls: 16, wickets: 0, overs: 3,    runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 0,  balls: 0,  wickets: 0, overs: 3,    runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Kartik",           runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m9",
    date: "2026-08-08",
    label: "Kings vs Royal Challengers",
    ground: "Home Gully Ground",
    scores: {
      "Kings": 56,
      "Royal Challengers": 35
    },
    players: [
      // Note: "Hardik" here is the real Hardik Swami (not a mix-up this time).
      // Yug's runs and Rudra's wickets corrected per updated scorecard.
      { name: "Pankaj Bhaiya",    runs: 6,  balls: 6,  wickets: 2, overs: 2,    runsGiven: 6,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 4,  balls: 11, wickets: 0, overs: 2,    runsGiven: 7,  catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 0,  balls: 2,  wickets: 0, overs: 1,    runsGiven: 6,  catches: 0, runOuts: 1 },
      { name: "YUG",              runs: 25, balls: 18, wickets: 1, overs: 3,    runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 26, balls: 35, wickets: 0, overs: 1,    runsGiven: 10, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 3,  balls: 7,  wickets: 2, overs: 2.83, runsGiven: 17, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 3,  balls: 5,  wickets: 0, overs: 2,    runsGiven: 15, catches: 0, runOuts: 1 },
      { name: "Sachin Bhaiya",    runs: 0,  balls: 1,  wickets: 2, overs: 2.17, runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Kartik",           runs: 6,  balls: 13, wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m8",
    date: "2026-08-05",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 65,
      "Kings": 58
    },
    players: [
      // Atharv batted across both teams again, combined into one line (3 runs off 11 balls).
      { name: "Rudra Chaudhary",  runs: 15, balls: 10, wickets: 1, overs: 3,    runsGiven: 22, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 17, balls: 23, wickets: 1, overs: 3,    runsGiven: 16, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 20, balls: 11, wickets: 0, overs: 3,    runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 3,  balls: 11, wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 18, balls: 24, wickets: 1, overs: 2,    runsGiven: 23, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 0,  balls: 3,  wickets: 3, overs: 3.33, runsGiven: 12, catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 28, balls: 22, wickets: 0, overs: 3,    runsGiven: 30, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m7",
    date: "2026-08-04",
    label: "Royal Challengers vs Kings",
    ground: "Home Gully Ground",
    scores: {
      "Royal Challengers": 79,
      "Kings": 58
    },
    players: [
      // Note: teams got reshuffled this match, so this isn't the usual
      // Rudra Challengers / Yogi Blasters split — kept the literal team
      // names from the scorecard. Atharv again batted across both teams,
      // so his line is combined (7 runs off 13 balls).
      { name: "Rudra Chaudhary",  runs: 5,  balls: 6,  wickets: 0, overs: 3, runsGiven: 22, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 15, balls: 14, wickets: 2, overs: 3, runsGiven: 18, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 43, balls: 33, wickets: 1, overs: 1, runsGiven: 5,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 1,  balls: 3,  wickets: 1, overs: 2, runsGiven: 13, catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 7,  balls: 13, wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 9,  balls: 10, wickets: 1, overs: 4, runsGiven: 38, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 20, balls: 19, wickets: 2, overs: 4, runsGiven: 27, catches: 0, runOuts: 1 },
      { name: "Pankaj Bhaiya",    runs: 18, balls: 18, wickets: 0, overs: 2, runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m6",
    date: "2026-08-02",
    label: "Rudra Challengers vs Yogi Blasters",
    ground: "Home Gully Ground",
    scores: {
      "Rudra Challengers": 129,
      "Yogi Blasters": 60
    },
    players: [
      // Note: "Hardik" in the original scorecard = Devansh Bhaiya (naming
      // mix-up). Atharv genuinely batted across both teams this match, so
      // his line is combined (12 runs off 18 balls).
      { name: "Pankaj Bhaiya",    runs: 82, balls: 49, wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 11, balls: 15, wickets: 3, overs: 3, runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 7,  balls: 6,  wickets: 0, overs: 3, runsGiven: 23, catches: 1, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 1,  balls: 3,  wickets: 1, overs: 2, runsGiven: 17, catches: 0, runOuts: 1 },
      { name: "Atharv",           runs: 12, balls: 18, wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 4,  balls: 6,  wickets: 1, overs: 4, runsGiven: 40, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 24, balls: 15, wickets: 1, overs: 3, runsGiven: 38, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 9,  balls: 13, wickets: 0, overs: 2, runsGiven: 24, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 1,  balls: 2,  wickets: 1, overs: 4, runsGiven: 27, catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m5",
    date: "2026-08-01",
    label: "Rudra Challengers vs Yogi Blasters",
    ground: "Home Gully Ground",
    scores: {
      "Rudra Challengers": 44,
      "Yogi Blasters": 43
    },
    players: [
      // Note: Atharv genuinely played across both teams this match — his
      // batting is combined into one line (9 runs off 28 balls).
      { name: "Pankaj Bhaiya",    runs: 2,  balls: 6,  wickets: 2, overs: 1.5,  runsGiven: 9,  catches: 1, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 25, balls: 23, wickets: 2, overs: 3,    runsGiven: 19, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 3,  balls: 8,  wickets: 1, overs: 2,    runsGiven: 11, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 1,  balls: 3,  wickets: 0, overs: 1,    runsGiven: 4,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 0,  balls: 2,  wickets: 2, overs: 3.83, runsGiven: 26, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 10, balls: 9,  wickets: 0, overs: 2,    runsGiven: 9,  catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 11, balls: 11, wickets: 0, overs: 1,    runsGiven: 5,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 4,  balls: 3,  wickets: 1, overs: 1,    runsGiven: 4,  catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 9,  balls: 28, wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m4",
    date: "2026-08-01",
    label: "Rudra Challengers vs Yogi Blasters",
    ground: "Home Gully Ground",
    scores: {
      "Rudra Challengers": 26,
      "Yogi Blasters": 27
    },
    players: [
      // Note: "Hardik" and "Sonu" in the original scorecard were both
      // naming mix-ups for the same real player — merged here into Chirag Bhaiya.
      { name: "Rudra Chaudhary",  runs: 4,  balls: 5,  wickets: 0, overs: 1,    runsGiven: 9,  catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 3,  balls: 8,  wickets: 0, overs: 1,    runsGiven: 14, catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 9,  balls: 9,  wickets: 0, overs: 1,    runsGiven: 4,  catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 2,  balls: 2,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 1,  balls: 9,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 1 },
      { name: "Yogi Ashish",      runs: 17, balls: 12, wickets: 1, overs: 2,    runsGiven: 7,  catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 3,  balls: 3,  wickets: 3, overs: 2.17, runsGiven: 7,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 1,  balls: 3,  wickets: 0, overs: 1,    runsGiven: 12, catches: 1, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Hardik Swami",     runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  {
    id: "m3",
    date: "2026-07-30",
    label: "Rudra Challengers vs Yogi Blasters",
    ground: "Home Gully Ground",
    scores: {
      "Rudra Challengers": 74,
      "Yogi Blasters": 50
    },
    players: [
      { name: "Pankaj Bhaiya",    runs: 42, balls: 37, wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 1,  balls: 4,  wickets: 0, overs: 4,    runsGiven: 21, catches: 0, runOuts: 1 },
      { name: "Hardik Swami",     runs: 6,  balls: 9,  wickets: 1, overs: 4,    runsGiven: 19, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 4,  balls: 11, wickets: 0, overs: 2,    runsGiven: 10, catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 3,  balls: 6,  wickets: 1, overs: 3,    runsGiven: 23, catches: 0, runOuts: 0 },
      { name: "Aniket Chaudhary", runs: 2,  balls: 7,  wickets: 0, overs: 3,    runsGiven: 21, catches: 0, runOuts: 1 },
      { name: "Rajeev Kumar",     runs: 10, balls: 19, wickets: 1, overs: 1,    runsGiven: 6,  catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 22, balls: 30, wickets: 1, overs: 3.17, runsGiven: 24, catches: 0, runOuts: 0 },
      { name: "Atharv",           runs: 7,  balls: 11, wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 0,  balls: 0,  wickets: 0, overs: 0,    runsGiven: 0,  catches: 0, runOuts: 0 }
    ]
  },
  // ---- Sample match — apna asli data isi format mein daalo ----
  {
    id: "m1",
    date: "2026-07-29",
    label: "Yogi Blasters vs Rudra Challengers",
    ground: "Home Gully Ground",
    scores: {
      "Yogi Blasters": 84,
      "Rudra Challengers": 70
    },
    players: [
      { name: "Aniket Chaudhary", runs: 23, balls: 20, wickets: 1, overs: 7, runsGiven: 7,  catches: 0, runOuts: 0 },
      { name: "Yogi Ashish",      runs: 26, balls: 18, wickets: 0, overs: 4, runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Rudra Chaudhary",  runs: 5,  balls: 34, wickets: 0, overs: 4, runsGiven: 30, catches: 0, runOuts: 0 },
      { name: "YUG",              runs: 28, balls: 18, wickets: 0, overs: 3, runsGiven: 20, catches: 0, runOuts: 0 },
      { name: "Devansh Bhaiya",   runs: 6,  balls: 11, wickets: 1, overs: 2, runsGiven: 11, catches: 1, runOuts: 0 },
      { name: "Chirag Bhaiya",    runs: 6,  balls: 9,  wickets: 0, overs: 0, runsGiven: 0,  catches: 0, runOuts: 0 },
      { name: "Pankaj Bhaiya",    runs: 52, balls: 42, wickets: 0, overs: 4, runsGiven: 33, catches: 0, runOuts: 0 },
      { name: "Rajeev Kumar",     runs: 1,  balls: 2,  wickets: 1, overs: 2, runsGiven: 19, catches: 0, runOuts: 0 }
    ]
  }
];

/* ============================================
   SEASON_TOTALS
   ⚡ YEH BHI DAILY / HAR MATCH KE BAAD EDIT KARO ⚡

   Yeh season ki running total hai — har player ke
   season bhar ke total runs (batters mein) aur total
   wickets (bowlers mein). Har match ke baad bas number
   ko current total mein add karke yahan update kar do.

   Orange Cap (sabse zyada runs) aur Purple Cap (sabse
   zyada wickets) yahi data se automatically nikalte hain
   — jo naam sabse upar aa jaaye, wahi winner ban jaata hai.

   Last updated: 2 Jan 2027 (m25 ke baad)
   ============================================ */

const SEASON_TOTALS = {
  batters: [
    { name: "Rudra Chaudhary",  runs: 231 },
    { name: "Aniket Chaudhary", runs: 368 },
    { name: "Devansh Bhaiya",   runs: 109 },
    { name: "YUG",              runs: 294 },
    { name: "Pankaj Bhaiya",    runs: 368 },
    { name: "Rajeev Kumar",     runs: 104 },
    { name: "Yogi Ashish",      runs: 125 },
    { name: "Chirag Bhaiya",    runs: 349 },
    { name: "Hardik Swami",     runs: 47 },
    { name: "Atharv",           runs: 42 },
    { name: "Sachin Bhaiya",    runs: 0 },
    { name: "Kartik",           runs: 6 },
    { name: "Tejas",            runs: 4 },
    { name: "Ganja",            runs: 59 }
  ],
  bowlers: [
    { name: "Yogi Ashish",      wickets: 21 },
    { name: "Chirag Bhaiya",    wickets: 8 },
    { name: "Aniket Chaudhary", wickets: 22 },
    { name: "YUG",              wickets: 26 },
    { name: "Rajeev Kumar",     wickets: 8 },
    { name: "Rudra Chaudhary",  wickets: 23 },
    { name: "Devansh Bhaiya",   wickets: 9 },
    { name: "Pankaj Bhaiya",    wickets: 6 },
    { name: "Hardik Swami",     wickets: 7 },
    { name: "Atharv",           wickets: 2 },
    { name: "Sachin Bhaiya",    wickets: 2 },
    { name: "Kartik",           wickets: 0 },
    { name: "Tejas",            wickets: 1 },
    { name: "Ganja",            wickets: 2 }
  ]
};
