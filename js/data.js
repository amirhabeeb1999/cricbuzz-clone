/**
 * Cricbuzz Clone - Mock Data
 * Realistic cricket data structured for easy API replacement
 */

// Team Flags (Using emoji flags for simplicity)
const FLAGS = {
    india: '🇮🇳',
    australia: '🇦🇺',
    england: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    pakistan: '🇵🇰',
    southAfrica: '🇿🇦',
    newZealand: '🇳🇿',
    sriLanka: '🇱🇰',
    bangladesh: '🇧🇩',
    westIndies: '🌴',
    afghanistan: '🇦🇫',
    zimbabwe: '🇿🇼',
    ireland: '🇮🇪',
    rcbw: '🔴',
    dcw: '🔵',
    csk: '💛',
    mi: '💙'
};

// Match Data
const MATCHES = [
    {
        id: 'match-1',
        series: 'WPL 2026',
        format: 't20',
        venue: 'M.Chinnaswamy Stadium, Bangalore',
        matchNo: 'Match 15',
        status: 'completed',
        result: 'Delhi Capitals Women won by 7 wkts',
        bannerBg: 'linear-gradient(135deg, #c31432 0%, #240b36 100%)',
        team1: {
            name: 'RCBW',
            fullName: 'Royal Challengers Bangalore Women',
            flag: FLAGS.rcbw,
            score: '109',
            overs: '20',
            wickets: null
        },
        team2: {
            name: 'DCW',
            fullName: 'Delhi Capitals Women',
            flag: FLAGS.dcw,
            score: '111-3',
            overs: '15.4',
            wickets: 3,
            isWinner: true
        },
        actions: ['FORECAST', 'TABLE', 'SCHEDULE'],
        hasVideo: true
    },
    {
        id: 'match-2',
        series: 'New Zealand Tour of India, 2026',
        format: 't20i',
        venue: 'Wankhede Stadium, Mumbai',
        matchNo: '3rd T20I',
        status: 'upcoming',
        result: 'Tomorrow • 7:30 AM',
        bannerBg: 'linear-gradient(135deg, #1a2980 0%, #26d0ce 100%)',
        team1: {
            name: 'India',
            fullName: 'India',
            flag: FLAGS.india,
            score: null,
            overs: null
        },
        team2: {
            name: 'New Zealand',
            fullName: 'New Zealand',
            flag: FLAGS.newZealand,
            score: null,
            overs: null
        },
        actions: ['SCHEDULE'],
        hasVideo: false
    },
    {
        id: 'match-3',
        series: 'Sri Lanka vs England 2026',
        format: 'odi',
        venue: 'R.Premadasa Stadium, Colombo',
        matchNo: '2nd ODI',
        status: 'completed',
        result: 'England won by 5 wkts',
        bannerBg: 'linear-gradient(135deg, #0052cc 0%, #001a33 100%)',
        team1: {
            name: 'SL',
            fullName: 'Sri Lanka',
            flag: FLAGS.sriLanka,
            score: '219',
            overs: '49.3'
        },
        team2: {
            name: 'ENG',
            fullName: 'England',
            flag: FLAGS.england,
            score: '223-5',
            overs: '46.2',
            wickets: 5,
            isWinner: true
        },
        actions: ['SCHEDULE'],
        hasVideo: false
    },
    {
        id: 'match-4',
        series: 'U19 World Cup 2026',
        format: 't20i',
        venue: 'Harare Sports Club, Harare',
        matchNo: 'Group A',
        status: 'completed',
        result: 'India U19 won by 8 wkts',
        bannerBg: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
        team1: {
            name: 'NZ U19',
            fullName: 'New Zealand U19',
            flag: FLAGS.newZealand,
            score: '145',
            overs: '20'
        },
        team2: {
            name: 'IND U19',
            fullName: 'India U19',
            flag: FLAGS.india,
            score: '148-2',
            overs: '17.3',
            isWinner: true
        },
        actions: ['SCHEDULE'],
        hasVideo: false
    },
    {
        id: 'match-5',
        series: 'Australia Tour of India 2026',
        format: 'test',
        venue: 'MA Chidambaram Stadium, Chennai',
        matchNo: '1st Test, Day 1',
        status: 'live',
        result: 'India 245/4 at Stumps',
        bannerBg: 'linear-gradient(135deg, #ff416c 0%, #8b1a1a 100%)',
        team1: {
            name: 'India',
            fullName: 'India',
            flag: FLAGS.india,
            score: '245-4',
            overs: '75'
        },
        team2: {
            name: 'Australia',
            fullName: 'Australia',
            flag: FLAGS.australia,
            score: null,
            overs: null
        },
        actions: ['SCHEDULE'],
        hasVideo: true
    }
];

// News Data
const NEWS = [
    {
        id: 'news-1',
        title: "Naqvi calls out 'injustice' to Bangladesh as PCB weighs World Cup participation",
        category: 'TOP STORIES',
        timestamp: '37s ago',
        featured: false,
        image: null,
        content: "Pakistan Cricket Board chairman Mohsin Naqvi has spoken out about the perceived injustice to Bangladesh in recent cricketing decisions..."
    },
    {
        id: 'news-2',
        title: "U19 World Cup: Ambrish's four-fer powers India to third straight win",
        category: 'U19 WORLD CUP',
        timestamp: '43m ago',
        featured: false,
        image: null,
        content: "Left-arm spinner Ambrish claimed four wickets as India continued their dominant run in the U19 World Cup with a comprehensive victory..."
    },
    {
        id: 'news-3',
        title: 'NO WORLD CUP FOR BANGLADESH',
        category: 'BREAKING',
        timestamp: '2h ago',
        featured: true,
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=450&h=280&fit=crop',
        content: "In a shocking development, questions arise about Bangladesh's participation in the upcoming World Cup as political tensions escalate..."
    },
    {
        id: 'news-4',
        title: "Kohli hints at IPL return as Royal Challengers prepare for mega auction",
        category: 'IPL 2026',
        timestamp: '3h ago',
        featured: false,
        image: null,
        content: "Virat Kohli has dropped hints about his potential return to the Indian Premier League, sending fans into a frenzy..."
    },
    {
        id: 'news-5',
        title: "England announce squad for India tour; Stokes makes comeback",
        category: 'ENGLAND CRICKET',
        timestamp: '4h ago',
        featured: false,
        image: null,
        content: "Ben Stokes returns to the England squad for the upcoming tour of India after recovering from his knee injury..."
    },
    {
        id: 'news-6',
        title: "Women's cricket gets biggest broadcast deal in history",
        category: 'WOMEN CRICKET',
        timestamp: '5h ago',
        featured: false,
        image: null,
        content: "In a landmark moment for women's cricket, broadcasters have agreed to a record-breaking deal for women's international cricket..."
    }
];

// Schedule Data
const SCHEDULE = [
    {
        date: '25',
        month: 'Jan',
        match: 'India vs New Zealand',
        venue: 'Wankhede Stadium, Mumbai',
        time: '7:30 PM',
        format: '3rd T20I'
    },
    {
        date: '27',
        month: 'Jan',
        match: 'WPL: MI vs CSK',
        venue: 'Brabourne Stadium, Mumbai',
        time: '7:30 PM',
        format: 'T20'
    },
    {
        date: '28',
        month: 'Jan',
        match: 'Sri Lanka vs England',
        venue: 'R.Premadasa Stadium, Colombo',
        time: '2:30 PM',
        format: '3rd ODI'
    },
    {
        date: '01',
        month: 'Feb',
        match: 'Australia vs India',
        venue: 'MA Chidambaram Stadium, Chennai',
        time: '9:30 AM',
        format: '1st Test, Day 1'
    },
    {
        date: '05',
        month: 'Feb',
        match: 'U19 WC Final',
        venue: 'Harare Sports Club',
        time: '1:30 PM',
        format: 'Final'
    }
];

// Series Data
const SERIES = [
    {
        id: 'nz-india-2026',
        name: 'New Zealand Tour of India 2026',
        dates: 'Jan 18 - Feb 14, 2026',
        format: 'T20I, ODI, Test'
    },
    {
        id: 'wpl-2026',
        name: 'Women\'s Premier League 2026',
        dates: 'Jan 12 - Mar 1, 2026',
        format: 'T20'
    },
    {
        id: 'sl-eng-2026',
        name: 'Sri Lanka vs England 2026',
        dates: 'Jan 20 - Feb 5, 2026',
        format: 'ODI, T20I'
    },
    {
        id: 'u19-wc-2026',
        name: 'U19 World Cup 2026',
        dates: 'Jan 15 - Feb 10, 2026',
        format: 'ODI'
    },
    {
        id: 'aus-india-2026',
        name: 'Australia Tour of India 2026',
        dates: 'Feb 1 - Mar 15, 2026',
        format: 'Test'
    }
];

// Teams Data
const TEAMS = [
    { id: 'india', name: 'India', flag: FLAGS.india },
    { id: 'australia', name: 'Australia', flag: FLAGS.australia },
    { id: 'england', name: 'England', flag: FLAGS.england },
    { id: 'pakistan', name: 'Pakistan', flag: FLAGS.pakistan },
    { id: 'south-africa', name: 'South Africa', flag: FLAGS.southAfrica },
    { id: 'new-zealand', name: 'New Zealand', flag: FLAGS.newZealand },
    { id: 'sri-lanka', name: 'Sri Lanka', flag: FLAGS.sriLanka },
    { id: 'bangladesh', name: 'Bangladesh', flag: FLAGS.bangladesh },
    { id: 'west-indies', name: 'West Indies', flag: FLAGS.westIndies },
    { id: 'afghanistan', name: 'Afghanistan', flag: FLAGS.afghanistan }
];

// Commentary Data (for match detail)
const COMMENTARY = {
    'match-1': [
        { over: '15.4', event: 'FOUR', text: 'DCW win! Shafali drives through covers for four. Delhi Capitals Women win by 7 wickets!' },
        { over: '15.3', event: '', text: 'Single to deep midwicket. DCW need 2 from 3 balls.' },
        { over: '15.2', event: 'FOUR', text: 'Shafali rocks back and pulls it to the boundary!' },
        { over: '15.1', event: '', text: 'Dot ball. Good length outside off, left alone.' },
        { over: '14.6', event: 'SIX', text: 'Massive! Shafali clears the long-on boundary with ease.' }
    ],
    'match-5': [
        { over: '75.0', event: '', text: 'STUMPS! India 245/4 at the end of Day 1. Kohli unbeaten on 89.' },
        { over: '74.5', event: '', text: 'Full delivery, defended solidly by Kohli.' },
        { over: '74.4', event: 'FOUR', text: 'Kohli drives through the covers. Beautiful shot!' },
        { over: '74.3', event: '', text: 'Short ball, ducked under by Kohli.' },
        { over: '74.2', event: '', text: 'Single to fine leg. Good running between the wickets.' }
    ]
};

// Scorecard Data (for match detail)
const SCORECARDS = {
    'match-1': {
        team1: {
            name: 'RCBW',
            innings: [
                { batsman: 'S Mandhana', dismissal: 'c Healy b Sharma', runs: 45, balls: 38, fours: 6, sixes: 1 },
                { batsman: 'E Perry', dismissal: 'b Yadav', runs: 23, balls: 22, fours: 3, sixes: 0 },
                { batsman: 'D Wyatt', dismissal: 'run out', runs: 18, balls: 16, fours: 2, sixes: 0 },
                { batsman: 'S Luus', dismissal: 'not out', runs: 12, balls: 14, fours: 1, sixes: 0 },
                { batsman: 'Others', dismissal: '', runs: 11, balls: 30, fours: 0, sixes: 0 }
            ],
            total: '109/8 (20 overs)'
        },
        team2: {
            name: 'DCW',
            innings: [
                { batsman: 'Shafali Verma', dismissal: 'not out', runs: 58, balls: 42, fours: 8, sixes: 2 },
                { batsman: 'M Lanning', dismissal: 'c Perry b Sharma', runs: 28, balls: 25, fours: 4, sixes: 0 },
                { batsman: 'J Rodrigues', dismissal: 'b Goswami', runs: 15, balls: 18, fours: 1, sixes: 0 },
                { batsman: 'A Healy', dismissal: 'not out', runs: 8, balls: 9, fours: 1, sixes: 0 }
            ],
            total: '111/3 (15.4 overs)'
        }
    }
};

// Export data for use
window.CricbuzzData = {
    MATCHES,
    NEWS,
    SCHEDULE,
    SERIES,
    TEAMS,
    COMMENTARY,
    SCORECARDS,
    FLAGS
};
