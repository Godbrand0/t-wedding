/*
  ✿ EVERYTHING ABOUT THE WEDDING LIVES HERE ✿
  Change the words between the quotes, save, and refresh the page.
  (The WhatsApp link preview is set separately, at the top of index.html.)
*/
window.WEDDING = {
  names: ["Purdam", "Bolaji"],
  hashtag: "#MeetTheOrundamis",
  date: "2026-12-19",        // year-month-day
  utcOffset: "+01:00",       // Nigeria time
  place: "Katon Rikkos, Plateau",
  rsvp: "https://withjoy.com/purdam-and-bolaji/rsvp",
  registry: "https://withjoy.com/purdam-and-bolaji/registrylinks",

  // From the invitation card
  families: {
    bride: "Late Comp. Waindu J. Multhafu Bullet (Rtd.) and Mrs Tabitha Waindu Multhafu",
    groom: "Pastor Babatunde and Pastor Mrs Olufunke Orundami",
  },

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
    ["photos/48bb08f7-8d7b-4fb7-93db-b406f07128cb.jpg", "photos/dc58c6df-3053-4966-bcd9-a911a4650216.jpg"],
    ["photos/d60d59c0-b26b-11f1-b8e2-29b46130a060-IMG_0499.jpg", "photos/58a0f670-b6dc-4691-863e-22c0c986f871.jpg"],
    ["photos/9bf7b9a4-6b7c-4e8e-a489-e5025bbac0e2.jpg", "photos/b9a19470-0664-402f-a64d-c2a3e700cb96.jpg"],
  ],

  /*
    Order of events. Times are 24-hour ("14:30" = 2:30 PM).
    Each part runs from "start" to "end"; the countdown uses these.
    The church items follow the couple's programme; their times are estimates (the programme has none).
    ⚠ The reception items are still a DRAFT: please check them with the couple.
  */
  /*
    Hymns for the church wedding. They show as slides in the Hymns section.
    Paste the words from the Open Heavens hymns into "lyrics": one string per verse or chorus,
    with \n between lines. A first line of "Verse 1", "Chorus", "Bridge" or "Ending" (anything in brackets after it is fine)
    becomes a small label, and choruses and bridges are set in italics. For example:
      lyrics: [
        "Verse 1 line one\nVerse 1 line two",
        "Chorus\nChorus line one\nChorus line two",
      ],
  */
  hymns: [
    {
      when: "Processional hymn",
      title: "Goodness of God",
      firstLine: "I love You, Lord, for Your mercy never fails me",
      lyrics: [
        "Verse 1\nI love You, Lord\nFor Your mercy never fails me\nAll my days, I've been held in Your hands\nFrom the moment that I wake up\nUntil I lay my head\nOh, I will sing of the goodness of God",
        "Chorus\n'Cause all my life You have been faithful\nAnd all my life You have been so, so good\nWith every breath that I am able\nOh, I will sing of the goodness of God",
        "Verse 2\nI love Your voice\nYou have led me through the fire\nAnd in darkest night You are close like no other\nI've known You as a Father\nI've known You as a Friend\nAnd I have lived in the goodness of God",
        "Chorus\n'Cause all my life You have been faithful\nAnd all my life You have been so, so good\nWith every breath that I am able\nOh, I will sing of the goodness of God",
        "Bridge (sing twice)\nYour goodness is running after, it's running after me\nYour goodness is running after, it's running after me\nWith my life laid down, I surrender now\nI give You everything\nYour goodness is running after, it's running after me",
        "Chorus\n'Cause all my life You have been faithful\nAnd all my life You have been so, so good\nWith every breath that I am able\nOh, I will sing of the goodness of God",
        "Ending\nI'm gonna sing of the goodness of God\nI'm gonna sing of the goodness of God",
      ],
    },
    {
      when: "Congregational hymn",
      title: "In Christ Alone",
      firstLine: "In Christ alone my hope is found",
      lyrics: [
        "Verse 1\nIn Christ alone my hope is found,\nHe is my light, my strength, my song;\nThis Cornerstone, this solid Ground,\nFirm through the fiercest drought and storm.\nWhat heights of love, what depths of peace,\nWhen fears are stilled, when strivings cease!\nMy Comforter, my All in All,\nHere in the love of Christ I stand.",
        "Verse 2\nIn Christ alone! Who took on flesh\nFullness of God in helpless babe!\nThis gift of love and righteousness\nScorned by the ones He came to save:\nTill on that cross as Jesus died,\nThe wrath of God was satisfied –\nFor every sin on Him was laid;\nHere in the death of Christ I live.",
        "Verse 3\nThere in the ground His body lay\nLight of the world by darkness slain:\nThen bursting forth in glorious Day\nUp from the grave He rose again!\nAnd as He stands in victory\nSin’s curse has lost its grip on me,\nFor I am His and He is mine –\nBought with the precious blood of Christ.",
        "Verse 4\nNo guilt in life, no fear in death,\nThis is the power of Christ in me;\nFrom life’s first cry to final breath.\nJesus commands my destiny.\nNo power of hell, no scheme of man,\nCan ever pluck me from His hand;\nTill He returns or calls me home,\nHere in the power of Christ I’ll stand.",
      ],
    },
    {
      when: "Recessional hymn",
      title: "Heaven Came Down",
      firstLine: "O what a wonderful, wonderful day",
      lyrics: [
        "Verse 1\nO what a wonderful, wonderful day,\nday I will never forget;\nAfter I’d wandered in darkness away,\nJesus my Savior I met.\nO what a tender, compassionate friend,\nHe met the need of my heart;\nShadows dispelling, with joy I am telling,\nHe made all the darkness depart.",
        "Chorus\nHeaven came down and glory filled my soul,\n(filled my soul)\nWhen at the cross the Savior made me whole;\n(made me whole)\nMy sins were washed away and my night was turned to day,\nHeaven came down and glory filled my soul! (filled my soul)",
        "Verse 2\nBorn of the Spirit with life from above into God’s family divine,\nJustified fully thru Calvary’s love,\nO what a standing is mine!\nAnd the transaction so quickly was made,\nwhen as a sinner I came,\nTook of the offer, of grace He did proffer,\nHe saved me, O praise His dear name!",
        "Chorus\nHeaven came down and glory filled my soul,\n(filled my soul)\nWhen at the cross the Savior made me whole;\n(made me whole)\nMy sins were washed away and my night was turned to day,\nHeaven came down and glory filled my soul! (filled my soul)",
        "Verse 3\nNow I’ve a hope that will surely endure after the passing of time;\nI have a future in heaven for sure there in those mansions sublime.\nAnd it’s because of that wonderful day,\nwhen at the cross I believed;\nRiches eternal and blessings supernal,\nfrom His precious hand I received.",
        "Chorus\nHeaven came down and glory filled my soul,\n(filled my soul)\nWhen at the cross the Savior made me whole;\n(made me whole)\nMy sins were washed away and my night was turned to day,\nHeaven came down and glory filled my soul! (filled my soul)",
      ],
    },
  ],

  parts: [
    {
      name: "Church Wedding",
      venue: "ECWA Plateau Church",
      address: "Liberty Dam Road, Katon Rikkos, Jos, Plateau State",
      start: "11:00",
      end: "13:00",
      note: "Officiating minister: Rev. Ray Chukwura. Service leaders: Tomiwa Orundami and Adariju Waindu.",
      events: [
        { time: "11:00", title: "Bridal procession", note: "All rise · Processional hymn: Goodness of God" },
        { time: "11:10", title: "Opening prayer", note: "Rev. Ray Chukwura" },
        { time: "11:15", title: "Congregational hymn", note: "In Christ Alone · Service leaders" },
        { time: "11:25", title: "Welcome address & greetings", note: "Rev. Ray Chukwura" },
        { time: "11:30", title: "Choir ministration", note: "Church choir" },
        { time: "11:40", title: "Sermon", note: "Rev. Ray Chukwura" },
        { time: "12:00", title: "Solemnization", note: "Rev. Ray Chukwura" },
        { time: "12:15", title: "Prayer for the couple", note: "Rev. Ray Chukwura" },
        { time: "12:25", title: "Signing of the marriage register" },
        { time: "12:35", title: "Thanksgiving", note: "Band" },
        { time: "12:45", title: "Announcements", note: "Service leaders" },
        { time: "12:50", title: "Closing prayer", note: "Rev. Ray Chukwura" },
        { time: "12:55", title: "Recession", note: "Band · Recessional hymn: Heaven Came Down" },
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
        name: "Muizz Gbadamosi", role: "Groomsman", photo: "photos/party-muizz.jpg",
        tag: "Friend to both of them, and the one who knows the whole story",
        bio: "Muiz is a genuine and dependable friend to the couple. He met the bride in 2017 and became close with the groom in 2022, and over the years, that friendship has grown into a strong bond between the three of them.\n\nHis friendship with the groom has been built on a shared love for Arsenal, football, and, of course, plenty of banter. Their competitive spirit has even extended to FPL, where they regularly battle it out and thoroughly enjoy the rivalry.\n\nMuiz is also the only groomsman who knows the full story of how the couple’s relationship began, having been supportive of them from the very beginning. His loyalty and friendship have made him an important part of their journey, and they are delighted to have him standing beside them as they begin this next chapter.\n\nHe is currently a Software Engineer and, fortunately for everyone, has managed to resist turning the wedding website into a software project.",
      },
      {
        name: "Tomiwa Orundami", role: "Groomsman", photo: "photos/party-tomiwa.jpg",
        tag: "The groom’s cousin, newly qualified doctor",
        bio: "Tomiwa is the groom’s cousin, but the groom has always taken him as a junior brother. Being the older one, the groom has always looked out for him and cared for him, and over the years that care has grown into a real friendship, one he shares with the rest of the siblings too.\n\nTomiwa graduated from medical school this year and is now a medical doctor, and he is coming all the way from Australia to celebrate with the couple. The groom asked him to stand on the train so he can be close to this moment and be prepared for what is to come. The groom is so proud of him and so glad to have him at the wedding.",
      },
      {
        name: "Tobi Orundami", role: "Groomsman", photo: "photos/party-tobi.jpg",
        tag: "The groom’s cousin and junior brother",
        bio: "Tobi is the groom’s cousin, and a junior brother the groom has always taken under his wing. The two of them talk like the best of friends, and anyone who spends time with them can see how special that bond is. The groom played a big part in teaching Tobi to drive, from the fundamentals all the way to parking.\n\nTobi is cheerful, very funny and into lots of interesting things; he even played American football. It has been a joy to watch him grow into a man of God whose love for God shows in everything he does. Today he works as a tax consultant at his dad’s firm.\n\nHe is a cousin the groom is proud to have, and a brother in every way that matters.",
      },
      /* Hidden for now: Kanye's full name and picture are on the way. Remove these comment marks to show him again.
      {
        name: "Kanye", role: "Groomsman", photo: "photos/party-kanye.jpg",
        tag: "The bride’s friend, and now the groom’s too",
        bio: "Kanye is a friend of the bride, and it was through her that the groom met him. He has been an important part of the couple’s journey from the start: supportive, dependable, and always there whenever they invite him to celebrate with them.\n\nAlong the way, he and the groom have built a special friendship of their own, with plenty of football banter, since Kanye supports Manchester United and the groom is an Arsenal man. We are so glad to have him beside us on our big day.",
      },
      */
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
    ["Can we take photos with our phones and cameras?", "Yes! We’d love for you to capture and share your favourite moments. Tag #MeetTheOrundamis when posting, and upload them right here on this page so we can relive them long after the celebration."],
  ],
  contacts: [
    ["Francis", "08131677661"],
    ["Ashiya", "08120454000"],
    ["Ashiya", "09066076955"],
    ["Ruth", "08062494756"],
  ],
};
