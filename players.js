const players = [
    {
        firstName: "Eric",
        lastName: "Comrie",
        number: 1,
        nickname: "Coms",
        position: "G",
        nhlProfile: "https://www.nhl.com/sharks/player/eric-comrie-8477480/stats",
        image: "https://assets.nhle.com/mugs/nhl/20262027/SJS/8477480.png"
    },

    {
        firstName: "Dylan",
        lastName: "Demelo",
        number: 2,
        nickname: "Smoke",
        position: "D",
        nhlProfile: "https://www.nhl.com/jets/player/dylan-demelo-8476331/stats",
        image: "https://assets.nhle.com/mugs/nhl/20262027/WPG/8476331.png"
    },

    {
        firstName: "Neil",
        lastName: "Pionk",
        number: 4,
        nickname: "Peeler",
        position: "D",
        nhlProfile: "https://www.nhl.com/jets/player/neal-pionk-8480145/stats",
        image: "https://assets.nhle.com/mugs/nhl/20262027/WPG/8480145.png"
    },

    {
        firstName: "Brendon",
        lastName: "Dillon",
        number: 5,
        nickname: "Dilly",
        position: "D",
        nhlProfile: "https://www.nhl.com/devils/player/brenden-dillon-8475455/stats",
        image:"https://www.hockeydb.com/ihdb/photos/brenden-dillon-2023-6378.jpg"
    },

    {
        firstName: "Vladislav",
        lastName: "Namestnikov",
        number: 7,
        nickname: "Vladi",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/vladislav-namestnikov-8476480/stats",
        image: "https://a.espncdn.com/combiner/i?img=/i/headshots/nhl/players/full/2562622.png"
    },

    {
        firstName: "Jacob",
        lastName: "Trouba",
        number: 8,
        nickname: "None Found",
        position: "D",
        nhlProfile: "https://www.nhl.com/sharks/player/jacob-trouba-8476885/stats",
        image: "https://assets.nhle.com/mugs/nhl/20262027/SJS/8476885.png"
    },

    {
        firstName: "Andrew",
        lastName: "Copp",
        number: 9,
        nickname: "Copper",
        position: "C",
        nhlProfile: "https://www.nhl.com/redwings/player/andrew-copp-8477429/stats",
        image: "https://www.hockeydb.com/ihdb/photos/andrew-copp-2019-6378.jpg"
    },

    {
        firstName: "Evander",
        lastName: "Kane",
        number: 9,
        nickname: "Kane Train",
        position: "LW",
        nhlProfile: "https://www.nhl.com/player/evander-kane-8475169/stats",
        image: "https://images.sportsnet.ca/player_headshots/NHL/600/4354082b-0f24-11e2-8525-18a905767e44.png"
    },

    {
        firstName: "Alex",
        lastName: "Iafalo",
        number: 9,
        nickname: "AI",
        positiion: "LW",
        nhlProfile: "https://www.nhl.com/jets/player/alex-iafallo-8480113/stats",
        image: "https://a.espncdn.com/combiner/i?img=/i/headshots/nhl/players/full/3652598.png"
    },
    
    {
        firstName: "Gabriel",
        lastName: "Vilardi",
        number: 13,
        nickname: "Gabe",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/gabriel-vilardi-8480014/stats",
        image: "https://a.espncdn.com/combiner/i?img=/i/headshots/nhl/players/full/4233583.png&w=350&h=254"
    },

    {
        firstName: "Andrew",
        lastName: "Ladd",
        number: 16,
        nickname: "Gary",
        position: "LW",
        nhlProfile: "https://www.nhl.com/player/andrew-ladd-8471217/stats",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzXHS5kjVuE_DInSDTGhAl9cAH2DcpQu9YtiFL4SBC-Q&s=10"
    },

    {
        firstName: "Adam",
        lastName: "Lowry",
        number: 17,
        nickname: "Lows",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/adam-lowry-8476392/stats",
        image: "https://images.sportsnet.ca/player_headshots/NHL/600/f2d03d98-f350-42c3-bbd3-cd6d704a0401.png"
    },

    {
        firstName: "Bryan",
        lastName: "Little",
        number: 18,
        nickname: "Litts",
        position: "C",
        nhlProfile: "https://www.nhl.com/player/bryan-little-8473412/stats",
        image: "https://a.espncdn.com/combiner/i?img=/i/headshots/nhl/players/full/3508.png"
    },

    {
        firstName: "Johnathan",
        lastName: "Toews",
        number: 19,
        nickname: "Tazer",
        position: "C",
        nhlProfile: "https://www.nhl.com/player/jonathan-toews-8473604/stats",
        image: "https://assets.nhle.com/mugs/nhl/latest/8473604.png"
    },

    {
        firstName: "Mason",
        lastName: "Appleton",
        number: 22,
        nickname: "Apple",
        position: "RW",
        nhlProfile: "https://www.nhl.com/redwings/player/mason-appleton-8478891/stats",
        image: "https://www.hockeydb.com/ihdb/photos/mason-appleton-2025-6378.jpg"
    },

    {
        firstName: "Blake",
        lastName: "Wheeler",
        number: 26,
        nickname: "Wheels",
        position: "RW",
        nhlProfile: "https://www.nhl.com/player/blake-wheeler-8471218/stats",
        image:"https://assets.nhle.com/mugs/nhl/latest/8471218.png"
    },

    {
        firstName: "Nikolaj",
        lastName: "Ehlers",
        number: 27,
        nickname: "Fly",
        position: "LW",
        nhlProfile: "https://www.nhl.com/hurricanes/player/nikolaj-ehlers-8477940/stats",
        image: "https://athletespeakers-assets.s3.us-west-2.amazonaws.com/speakers/1532534474_nikolaj-ehlers.png"
    },

    {
        firstName: "Patrick",
        lastName: "Liane",
        number: 29,
        nickname: "Hatrick",
        position: "RW",
        nhlProfile: "https://www.nhl.com/player/patrik-laine-8479339/stats",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgBQbNfFKrEhV1CysszJ09OtFc5ty4rozuc1XAbrAVaQ&s=10"
    },

    {
        firstName: "Onjre",
        lastName: "Pavelec",
        number: 31,
        nickname: "Pavey",
        position: "G",
        nhlProfile: "https://www.nhl.com/player/ondrej-pavelec-8471715/stats",
        image: "https://www.hockeydb.com/ihdb/photos/ondrej-pavelec-2016-6378.jpg"
    },

    {
        firstName: "Dustin",
        lastName: "Byfuglien",
        number: 33,
        nickname: "Big Buff",
        position: "D",
        nhlProfile: "https://www.nhl.com/player/dustin-byfuglien-8470834/stats",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBAOY6b5SzMJMBUjG7de5nUmXwl6sWGppTtKpmnPh1KWlcJui67SEP5CC1&s=10"
    },

    {
        firstName: "Connor",
        lastName: "Hellebuyck",
        number: 37,
        nickname: "Helle",
        position: "G",
        nhlProfile: "https://www.nhl.com/devils/player/connor-hellebuyck-8476945/stats",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPAg-COVA6od2pZxrAU6PPGjdWNVipMeM-DcwqJdcNuw&s=10"
    },

    {
        firstName: "Tobias",
        lastName: "Enstrom",
        number: 39,
        nickname: "Mighty Moose",
        position: "D",
        nhlProfile: "https://www.nhl.com/player/toby-enstrom-8470828/stats",
        image:"https://assets.nhle.com/mugs/nhl/latest/8470828.png"
    },

    {
        firstName: "Mark",
        lastName: "Scheifele",
        number: 55,
        nickname: "Scheif",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/mark-scheifele-8476460/stats",
        image:"https://a.espncdn.com/i/headshots/nhl/players/full/2562632.png"
    },

    {
        firstName: "Tyler",
        lastName: "Myers",
        number: 57,
        nickname: "Mysie",
        position: "D",
        nhlProfile: "https://www.nhl.com/stars/player/tyler-myers-8474574/stats",
        image:"https://www.hockeydb.com/ihdb/photos/tyler-myers-2015-6378.jpg"
    },

    {
        firstName: "Viggo",
        lastName: "Bjorck",
        number: 61,
        nickname: "None Found",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/viggo-björck-8486025/stats",
        image:"https://assets.nhle.com/mugs/nhl/20262027/WPG/8486025.png"
    },

    {
        firstName: "Logan",
        lastName: "Stanley",
        number: 64,
        nickname: "Stanimal",
        position: "D",
        nhlProfile: "https://www.nhl.com/islanders/player/logan-stanley-8479378/stats",
        image:"https://www.officepools.com/media/1756910262/photos/7126.png"
    },

    {
        firstName: "Micheal",
        lastName: "Frolik",
        number: 67,
        nickname: "Baby Jagr",
        position: "RW",
        nhlProfile: "https://www.nhl.com/player/michael-frolik-8473564/stats",
        image:"https://assets.nhle.com/mugs/nhl/latest/8473564.png"
    },

    {
        firstName: "Stuart",
        lastName: "Skinner",
        number: 74,
        nickname: "Stu",
        position: "G",
        nhlProfile: "https://www.nhl.com/jets/player/stuart-skinner-8479973/stats",
        image: "https://a.espncdn.com/combiner/i?img=/i/headshots/nhl/players/full/4268767.png"
    },

    {
        firstName: "Kyle",
        lastName: "Connor",
        number: 81,
        nickname: "KFC",
        position: "LW",
        nhlProfile: "https://www.nhl.com/jets/player/kyle-connor-8478398/stats",
        image: "https://b.fssta.com/uploads/application/nhl/headshots/5074.png"
    },

    {
        firstName: "Mathieu",
        lastName: "Perreault",
        number: 85,
        nickname: "Frenchy",
        position: "LW",
        nhlProfile: "https://www.nhl.com/player/mathieu-perreault-8473618/stats",
        image:"https://assets.nhle.com/mugs/nhl/20092010/WSH/8473618.png"
    },

    {
        firstName: "Nate",
        lastName: "Schmidt",
        number: 88,
        nickname: "Schmitty",
        position: "D",
        nhlProfile: "https://www.nhl.com/utah/player/nate-schmidt-8477220/stats",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRR-jdFWY4QQ5f2Sb579EqLalJEcsCPKTS99zHUA3ef3ae2cdRSHwWbkpm&s=10"
    },

    {
        firstName: "Cole",
        lastName: "Perfetti",
        number: 91,
        nickname: "Fetts",
        position: "C",
        nhlProfile: "https://www.nhl.com/jets/player/cole-perfetti-8482149/stats",
        image: "https://b.fssta.com/uploads/application/nhl/headshots/6372.vresize.350.350.medium.2.png"
    },
];