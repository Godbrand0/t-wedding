/*
  ✿ EVERYTHING ABOUT THE WEDDING LIVES HERE ✿
  Change the words between the quotes, save, and refresh the page.
  (The WhatsApp link preview is set separately, at the top of index.html.)
*/
window.WEDDING = {
  names: ["Purdam", "Bolaji"],
  hashtag: "#MeetsTheOrundamis",
  date: "2026-12-19",        // year-month-day
  utcOffset: "+01:00",       // Nigeria time
  place: "Katon Rikkos, Plateau",
  rsvp: "https://withjoy.com/purdam-and-bolaji/rsvp",
  registry: "https://withjoy.com/purdam-and-bolaji/registrylinks",

  welcome: [
    "You’re Invited! 🤍",
    "Join us as we celebrate love, family, friendship, and the beginning of a beautiful new chapter with our Lord.",
    "We can’t wait to celebrate with you! 💍✨",
  ],

  // Slides at the top of the page
  carousel: [
    "photos/4297bc3b-ddd3-46e9-9c31-a1c0998af474.jpg",
    "photos/8eb78231-0071-493e-aba3-503c189a915d.jpg",
    "photos/60d287cc-e87f-4960-bf29-b65eaf644155.jpg",
    "photos/ba165869-e608-424f-b1a0-629d8c22cb9e.jpg",
    "photos/9bf7b9a4-6b7c-4e8e-a489-e5025bbac0e2.jpg",
    "photos/c6e07d97-f112-45e3-bee8-dba38d0c5e8b.jpg",
    "photos/d60d59c0-b26b-11f1-b8e2-29b46130a060-IMG_0499.jpg",
    "photos/b9a19470-0664-402f-a64d-c2a3e700cb96.jpg",
    "photos/58a0f670-b6dc-4691-863e-22c0c986f871.jpg",
  ],

  // Faded pictures at the sides of the page. They change as guests scroll.
  backdrop: [
    ["photos/af7e36ad-a469-4172-bc30-430f981a6b71.jpg", "photos/c3ca2f3b-142a-4d24-8251-4fa2d4f7ffc3.jpg"],
    ["photos/d58923b0-b26d-11f1-b8e2-29b46130a060-IMG_7625.jpg", "photos/159216e2-ac17-4e8c-b111-f2969520b474.jpg"],
    ["photos/b0e7d654-0f52-4b77-9e11-1206480c8a19.jpg", "photos/dc58c6df-3053-4966-bcd9-a911a4650216.jpg"],
    ["photos/d60d59c0-b26b-11f1-b8e2-29b46130a060-IMG_0499.jpg", "photos/58a0f670-b6dc-4691-863e-22c0c986f871.jpg"],
    ["photos/9bf7b9a4-6b7c-4e8e-a489-e5025bbac0e2.jpg", "photos/b9a19470-0664-402f-a64d-c2a3e700cb96.jpg"],
  ],

  /*
    Order of events. Times are 24-hour ("14:30" = 2:30 PM).
    Each part runs from "start" to "end"; the countdown uses these.
    ⚠ The items inside each part are a DRAFT: please check them with the couple.
  */
  parts: [
    {
      name: "Church Wedding",
      venue: "ECWA Plateau Church",
      address: "Plateau State",
      start: "11:00",
      end: "13:00",
      events: [
        { time: "10:30", title: "Guests arrive & are seated" },
        { time: "11:00", title: "Arrival of the bride", note: "All rise" },
        { time: "11:15", title: "Praise & worship" },
        { time: "11:35", title: "Sermon" },
        { time: "12:00", title: "Exchange of vows & rings" },
        { time: "12:20", title: "Signing of the register & blessing" },
        { time: "12:40", title: "Recessional & photographs" },
      ],
    },
    {
      name: "Reception",
      venue: "Usiju World Event Center",
      address: "Plot 731 Apollo Cres, off Secretariat Road, Jos 930101, Plateau, Nigeria",
      start: "14:00",
      end: "17:00",
      note: "The reception kicks in immediately after the church wedding. Contact the couple for asoebi details.",
      events: [
        { time: "14:00", title: "Guests seated & opening prayer" },
        { time: "14:20", title: "Grand entrance of the couple", note: "On your feet!" },
        { time: "14:45", title: "Remarks & toast to the couple" },
        { time: "15:00", title: "Lunch is served" },
        { time: "15:40", title: "Cutting of the cake" },
        { time: "16:00", title: "First dance, then the dance floor opens" },
        { time: "16:40", title: "Vote of thanks & closing prayer" },
      ],
    },
  ],

  story: [
    "Sometimes, the most beautiful love stories begin in the most unexpected places. Their story began on Instagram, when a photo of her appeared on his Explore page. The picture, beautifully captured by her friend Jennifer, caught his attention, and he decided to send her a DM. Unfortunately, there was no response.",
    "Not one to give up so easily, he reached out to his friend Larry, who connected with Kemi, a friend of a friend who also happened to be her friend. After a little convincing from Kemi, she finally replied to his message, and a simple Instagram DM became the beginning of something truly special.",
    "After nearly two months of talking and getting to know each other, he took a four hour flight to visit her. They spent time together, went on dates, shared plenty of laughter, and he even had the opportunity to meet her sister.",
    "When he returned to Winnipeg, the plan was for her to visit him next. But then, life had another beautiful surprise in store. He received a job opportunity in British Columbia, accepted it, and relocated. What began as a long distance connection soon became a shared journey.",
    "Since July 2022, their relationship has continued to grow through love, friendship, laughter, and countless memories. She has become his best friend, his safe place, and one of the greatest blessings in his life. What started with a photo on Instagram has grown into a love story that has brought two people closer than they ever imagined. And now, after four beautiful years together, they are getting ready to begin the next chapter of their story: forever. 💍❤️",
  ],
  storyPhotos: [
    "photos/d58923b0-b26d-11f1-b8e2-29b46130a060-IMG_7625.jpg",
    "photos/476226ed-9623-44b5-86a6-eb67db509c5f.jpg",
    "photos/dc58c6df-3053-4966-bcd9-a911a4650216.jpg",
  ],
  storyQA: [
    ["What’s your favorite activity to do together?", "We love praying, eating and singing karaoke together"],
    ["Where are you headed for your honeymoon?", "It’s a secret shhhh 🤫"],
    ["What’s the best meal you’ve had together?", "We love to eat seafood boil and Suya"],
  ],

  /*
    Wedding party. "tag" is the one-line relationship shown first when you hover or tap;
    "bio" is the full write-up (a blank line starts a new paragraph).
  */
  party: {
    bride: [
      {
        name: "Jafiada Waindu", role: "Maid of Honor", photo: "photos/party-jafiada.jpg",
        tag: "The bride’s younger sister",
        bio: "Jafi, the bride’s steady and selfless younger sister. The Bride and Jafi share a bond rooted in loyalty, ease, and quiet strength. Jafi has always been the reliable sister, the one who doesn’t complain, who steps in without being asked, and who makes everyone’s life lighter. She is the reason this wedding can be planned with peace of mind from thousands of miles away, and we are deeply grateful for her. Jafi is a hardworking banker, dedicated and disciplined. We couldn’t be happier to have her stand with us as the maid of honour on this special day.",
      },
      {
        name: "Janada Waindu", role: "Bridesmaid", photo: "photos/party-janada.jpg",
        tag: "The bride’s struggle partner in Canada",
        bio: "Jana, the bride’s struggle partner. The Bride lived in Canada for six years on her own, until Jana joined her four and half years ago. From that moment, they’ve shared a home, navigated the ups and downs of adulting together, and built a bond strengthened by every challenge and every victory. Jana works as a Team Lead Support Worker at an Indigenous organization supporting survivors of domestic violence. We are honoured to have her standing beside us on this special day.",
      },
      {
        name: "Adariju Waindu", role: "Bridesmaid", photo: "photos/party-adariju.jpg",
        tag: "The bride’s baby sister",
        bio: "Adariju is the bride’s baby sister and the cherished last born. Adariju has always been the baby of the house, the youngest, the softest spot in everyone’s heart. Because of the significant age gap, she and the Bride haven’t lived together much, but she will always be a baby to her sister. Even from afar, Adariju has remained dear to the Bride, a constant reminder of home, joy, and family. She is now rounding up her degree and preparing to graduate, stepping confidently into her future. With her aspiration to become a Medical Laboratory Scientist, she carries ambition, discipline, and a quiet determination that inspires all of us. We are so glad to have her standing beside us on this big day.",
      },
      {
        name: "Jimpinu Wophil", role: "Bridesmaid", photo: "photos/party-jimpinu.jpg",
        tag: "The bride’s friend since secondary school",
        bio: "Jenn is one of the OGs in my circle. We first met in secondary school in 2004 at Canaan High School, where I was the “school daughter” of her elder sister. Years later, we reconnected in Vancouver in 2016, where our friendship truly grew. Jenn is one of the most creative, smart, hardworking, and engaging people I know. If you need a definition of a hustler, she’s it! She’s a filmmaker, creative director, producer, and CEO of ChopLife and Jamaa Creative, and she’s currently working on her first film. We’re so honoured to have her standing beside us on our big day.",
      },
      {
        name: "Maria Ehwe", role: "Bridesmaid", photo: "photos/party-maria.jpg",
        tag: "The bride’s high school roommate",
        bio: "Maria and the Bride first met as roommates at Canaan High School. Even after graduation, they kept in touch and that steady communication is what grew their bond into the real closeness they have today. Back in school, Maria was so small that the Bride always felt protective of her. Now she’s a tall terrorist 😅 confident, bold, and full of personality, in the best possible way. Maria works as a Program Manager, a trainer, and a creative, bringing skill and imagination into everything she does. We are so happy to have her by our side.",
      },
      {
        name: "Jennifer Obeya", role: "Bridesmaid", photo: "photos/party-jennifer.jpg",
        tag: "The bride’s friend since 2010 in Jos",
        bio: "Jennifer and the Bride met in 2010 in Jos through her cousin. They clicked instantly, and even with time and distance, they’ve always found their way back to each other. Jennifer is that rare kind of friend who shows up with full sincerity, no matter how long it’s been. Anytime the bride reaches out, Jennifer responds with joy, warmth, and a willingness to step in without hesitation. She currently works as a fashion designer, and we are so excited to have her celebrate with us on our big day.",
      },
      {
        name: "Stacy Heman", role: "Bridesmaid", photo: "photos/party-stacy.jpg",
        tag: "The bride’s sister-friend from Yola",
        bio: "Stacy, the bride’s joyful sister‑friend from Yola. Stacy and the Bride met in 2017 through mutual friends, and what began as a simple connection quickly grew into a deep, effortless friendship. Stacy has always been that positive presence: someone who brings genuine love, warmth, and joy wherever she goes. She celebrates every win the Bride has with a full heart, and her spirit makes her one of the easiest people to love. She works as a Program Coordinator with the Canadian Mental Health Association (CMHA), a role that reflects her compassion, dedication, and the steady kindness she carries into every space. We are so glad to have her with us on our big day.",
      },
    ],
    groom: [
      {
        name: "Selu Iyortyom", role: "Best Man", photo: "photos/party-selu.jpg",
        tag: "The groom’s friend from the Winnipeg football pitch",
        bio: "For the groom and Selu, their journey began in 2017 in Winnipeg, where their mutual love for soccer brought them together. What started on the football field gradually grew into a lasting friendship, with shared experiences that extended beyond the game. Selu was not just a friend; he was also part of the groom’s entrepreneurial journey, modelling for Bolshore Jerseys, the groom’s jersey business, and supporting the vision from its early days. Today, Selu is a General Contractor and a proud farmer, cultivating ginger, rice, and cassava. As the groom takes another significant step in life, having Selu stand beside him as his best man is a reflection of a friendship that has grown through the years and remained true through every season.",
      },
      {
        name: "Kim Olajufaye", role: "Groomsman", photo: "photos/party-kim.jpg",
        tag: "The groom’s friend from Dayspring Church",
        bio: "Kim and the groom met at Dayspring Church, where they became close friends and went on to build the church’s very first Protocol Department together. That season shaped them, and they’ve stayed tightly connected ever since. Kim is also a Captain for a major airline, disciplined, dependable, and deeply committed to excellence. I’m grateful to have him standing with me for this special chapter.",
      },
      {
        name: "Gbenga Afolabi", role: "Groomsman", photo: "photos/party-gbenga.jpg",
        tag: "The groom’s true Day 1",
        bio: "The groom’s true Day 1. Gbenga and the groom met in 2017 while working together, and they’ve been through quite a lot side by side since then. From the very beginning, his drive, zeal, and hunger to achieve have always stood out, qualities that make him genuinely admirable. Today, Gbenga is an Aeronautical Engineer, a testament to his discipline and ambition. We’re so glad to have him beside us on our special day.",
      },
      {
        name: "Muizz Gbadamosi", role: "Groomsman", photo: "photos/party-muizz.jpg",
        tag: "Friend to both of them, and the one who knows the whole story",
        bio: "Muiz is a genuine and dependable friend to the couple. He met the bride in 2017 and became close with the groom in 2022, and over the years, that friendship has grown into a strong bond between the three of them.\n\nHis friendship with the groom has been built on a shared love for Arsenal, football, and, of course, plenty of banter. Their competitive spirit has even extended to FPL, where they regularly battle it out and thoroughly enjoy the rivalry.\n\nMuiz is also the only groomsman who knows the full story of how the couple’s relationship began, having been supportive of them from the very beginning. His loyalty and friendship have made him an important part of their journey, and they are delighted to have him standing beside them as they begin this next chapter.\n\nHe is currently a Software Engineer and, fortunately for everyone, has managed to resist turning the wedding website into a software project.",
      },
      {
        name: "Mofe Akperi", role: "Groomsman", photo: "photos/party-mofe.jpg",
        tag: "The groom’s brother from NYSC days",
        bio: "Mofe, the groom’s brother from those unforgettable NYSC days. The Groom and Mofe met in Lokoja, Kogi State during NYSC in 2015, and vibed instantly 😂. They lived together throughout that season, and from then on, Mofe has been nothing short of a brother: loyal, steady, and always present. Today, he’s the Regional Manager (North) at Lending Automation. They’ve come a long way since those NYSC days, and we’re truly happy to have him standing with us for this special chapter.",
      },
      {
        name: "Ahmad Hamis", role: "Groomsman", photo: "photos/party-ahmad.jpg",
        tag: "The groom’s classmate from the University of Manitoba",
        bio: "Ahmad, the groom’s brilliant brother from U of M. The Groom and Ahmad met at the University of Manitoba in Canada through a class they took together 😂. From that first connection, Ahmad’s intelligence stood out immediately; he remains one of the sharpest minds the groom has ever encountered. Their friendship is special because every catch‑up feels effortless, like they were just talking yesterday. Ahmad is currently a Technical Advisor to the Managing Director on the REA’s Technical Advisory Team, an agency under the Ministry of Power. We are so glad to have him beside us on our special day.",
      },
    ],
  },

  stays: [
    { name: "Peregrine Hotel Jos", distance: "6.4 km from the venue" },
    { name: "The Arcadia by Edkay", distance: "3.6 km from the venue" },
  ],
  stayNote: "Guests are responsible for making their own reservations and payments. We recommend booking early, as availability may be limited closer to the wedding date.",

  faq: [
    ["Can I bring a guest?", "1 or 2 is fine."],
    ["Are kids welcome?", "We love your little ones, and will love to see them as long as they are grounded and being looked after."],
    ["Where can I park?", "A dedicated parking team will guide you to the parking area when you arrive. There is ample space for cars, so you can arrive with ease and enjoy the celebration."],
    ["What should I wear?", "Check our asoebi for each family. Contact the couple for more info."],
    ["Is the wedding indoors or outdoors?", "Our wedding ceremony and reception are both indoors."],
    ["Can we take photos with our phones and cameras?", "Yes! We’d love for you to capture and share your favourite moments. Tag #MeetsTheOrundamis when posting, and upload them right here on this page so we can relive them long after the celebration."],
  ],
  contacts: [
    ["Francis", "08131677661"],
    ["Ashiya", "08120454000"],
    ["Ashiya", "09066076955"],
    ["Ruth", "08062494756"],
  ],
};
