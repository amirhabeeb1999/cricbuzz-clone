/**
 * Cricbuzz AI Assistant
 * Intelligent cricket chatbot with context-aware responses
 */

(function () {
    'use strict';

    // DOM Elements
    const toggleBtn = document.getElementById('aiToggleBtn');
    const chatWindow = document.getElementById('aiChatWindow');
    const minimizeBtn = document.getElementById('aiMinimizeBtn');
    const messagesContainer = document.getElementById('aiChatMessages');
    const inputField = document.getElementById('aiInput');
    const sendBtn = document.getElementById('aiSendBtn');
    const quickBtns = document.querySelectorAll('.ai-quick-btn');

    // State
    let isOpen = false;
    let isTyping = false;

    // Knowledge Base - Cricket Information
    const KNOWLEDGE = {
        liveMatches: () => {
            const { MATCHES } = window.CricbuzzData;
            const live = MATCHES.filter(m => m.status === 'live');
            if (live.length === 0) {
                return "Currently there are no live matches. However, I can show you upcoming matches or recent results!";
            }
            return live.map(m => `🔴 **${m.team1.name} vs ${m.team2.name}**\n${m.team1.score || '-'} vs ${m.team2.score || '-'}\n${m.result}`).join('\n\n');
        },

        upcomingMatches: () => {
            const { SCHEDULE } = window.CricbuzzData;
            return SCHEDULE.slice(0, 3).map(s => `📅 **${s.match}**\n${s.date} ${s.month} • ${s.time}\n📍 ${s.venue}`).join('\n\n');
        },

        latestNews: () => {
            const { NEWS } = window.CricbuzzData;
            return NEWS.slice(0, 3).map(n => `📰 **${n.title}**\n${n.timestamp}`).join('\n\n');
        },

        matchInfo: (query) => {
            const { MATCHES } = window.CricbuzzData;
            const q = query.toLowerCase();
            const match = MATCHES.find(m =>
                m.team1.name.toLowerCase().includes(q) ||
                m.team2.name.toLowerCase().includes(q) ||
                m.series.toLowerCase().includes(q)
            );
            if (match) {
                return `🏏 **${match.team1.name} vs ${match.team2.name}**\n\n` +
                    `📍 **Venue:** ${match.venue}\n` +
                    `🏆 **Series:** ${match.series}\n` +
                    `📋 **Format:** ${match.format.toUpperCase()}\n` +
                    `📊 **Status:** ${match.result}\n\n` +
                    (match.team1.score ? `${match.team1.name}: ${match.team1.score} ${match.team1.overs ? `(${match.team1.overs})` : ''}\n` : '') +
                    (match.team2.score ? `${match.team2.name}: ${match.team2.score} ${match.team2.overs ? `(${match.team2.overs})` : ''}` : '');
            }
            return null;
        },

        teams: () => {
            const { TEAMS } = window.CricbuzzData;
            return "Here are the international teams:\n\n" +
                TEAMS.map(t => `${t.flag} ${t.name}`).join('\n');
        },

        series: () => {
            const { SERIES } = window.CricbuzzData;
            return "Current/Upcoming Series:\n\n" +
                SERIES.map(s => `🏆 **${s.name}**\n📅 ${s.dates}`).join('\n\n');
        }
    };

    // AI Response Generator
    function generateResponse(query) {
        const q = query.toLowerCase().trim();

        // Greetings
        if (/^(hi|hello|hey|namaste|good morning|good evening)/i.test(q)) {
            return "Hello! 👋 Great to have you here! How can I help you with cricket today? You can ask me about live scores, upcoming matches, news, or any team!";
        }

        // Live scores
        if (q.includes('live') || q.includes('score') || q.includes('current')) {
            return "🔴 **Live Matches:**\n\n" + KNOWLEDGE.liveMatches();
        }

        // Upcoming matches
        if (q.includes('upcoming') || q.includes('schedule') || q.includes('next') || q.includes('tomorrow')) {
            return "📅 **Upcoming Matches:**\n\n" + KNOWLEDGE.upcomingMatches() + "\n\nWould you like more details about any of these matches?";
        }

        // News
        if (q.includes('news') || q.includes('latest') || q.includes('update')) {
            return "📰 **Latest Cricket News:**\n\n" + KNOWLEDGE.latestNews() + "\n\nClick on any news item on the homepage to read the full story!";
        }

        // Teams
        if (q.includes('team') || q.includes('countries') || q.includes('nations')) {
            return KNOWLEDGE.teams();
        }

        // Series
        if (q.includes('series') || q.includes('tournament') || q.includes('cup')) {
            return KNOWLEDGE.series();
        }

        // Specific match queries
        const matchTerms = ['vs', 'match', 'ind', 'aus', 'eng', 'pak', 'nz', 'sa', 'sl', 'ban', 'wi', 'afg', 'rcb', 'dc', 'csk', 'mi', 'wpl', 'ipl'];
        if (matchTerms.some(term => q.includes(term))) {
            const matchInfo = KNOWLEDGE.matchInfo(q);
            if (matchInfo) {
                return matchInfo;
            }
        }

        // Navigation help
        if (q.includes('navigate') || q.includes('go to') || q.includes('show me') || q.includes('where') || q.includes('how to')) {
            return "🧭 **Navigation Help:**\n\n" +
                "• **Live Scores** - Click 'Live Scores' in the header\n" +
                "• **Schedule** - Click 'Schedule' in the navigation\n" +
                "• **News** - Click 'News' or scroll to the news section\n" +
                "• **Match Details** - Click on any match card\n" +
                "• **Teams** - Click 'Teams' in the header\n\n" +
                "What would you like to explore?";
        }

        // Player queries (generic response)
        if (q.includes('player') || q.includes('batsman') || q.includes('bowler') || q.includes('kohli') || q.includes('rohit') || q.includes('bumrah')) {
            return "🏏 **Player Information:**\n\nI can help you find player stats! Use the search or navigate to Teams → Select a team to see their squad and player details.\n\nPopular players:\n• Virat Kohli\n• Rohit Sharma\n• Jasprit Bumrah\n• Pat Cummins\n• Joe Root";
        }

        // Stats
        if (q.includes('stat') || q.includes('ranking') || q.includes('record')) {
            return "📊 **Rankings & Stats:**\n\nClick 'Rankings' in the header to see:\n• ICC Test Rankings\n• ICC ODI Rankings\n• ICC T20I Rankings\n\nFor detailed stats, visit individual player or team pages!";
        }

        // Thanks
        if (q.includes('thank') || q.includes('thanks') || q.includes('thx')) {
            return "You're welcome! 😊 Feel free to ask if you need anything else. Enjoy the cricket! 🏏";
        }

        // Goodbye
        if (q.includes('bye') || q.includes('goodbye') || q.includes('see you')) {
            return "Goodbye! 👋 Come back anytime for cricket updates. Have a great day! 🏏";
        }

        // Default response
        return "🤔 I'm not sure I understood that. Here's what I can help with:\n\n" +
            "• **Live Scores** - Ask 'What are the live scores?'\n" +
            "• **Upcoming Matches** - Ask 'What matches are coming up?'\n" +
            "• **News** - Ask 'Show me latest news'\n" +
            "• **Match Info** - Ask 'Tell me about IND vs NZ'\n" +
            "• **Teams** - Ask 'Show me all teams'\n\n" +
            "Try one of these or use the quick action buttons below! 👇";
    }

    // Add message to chat
    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${isUser ? 'ai-message-user' : 'ai-message-bot'}`;

        // Simple markdown-like formatting
        let formattedContent = content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        messageDiv.innerHTML = `<div class="ai-message-content">${formattedContent}</div>`;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Show typing indicator
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message ai-message-bot ai-typing';
        typingDiv.innerHTML = `
            <div class="ai-message-content">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return typingDiv;
    }

    // Handle user input
    function handleUserInput() {
        const query = inputField.value.trim();
        if (!query || isTyping) return;

        // Add user message
        addMessage(query, true);
        inputField.value = '';

        // Show typing indicator
        isTyping = true;
        const typingIndicator = showTyping();

        // Simulate AI thinking time
        const thinkTime = 500 + Math.random() * 1000;
        setTimeout(() => {
            typingIndicator.remove();
            const response = generateResponse(query);
            addMessage(response);
            isTyping = false;
        }, thinkTime);
    }

    // Toggle chat window
    function toggleChat() {
        isOpen = !isOpen;
        chatWindow.classList.toggle('active', isOpen);
        toggleBtn.querySelector('.ai-icon').style.display = isOpen ? 'none' : 'block';
        toggleBtn.querySelector('.ai-close-icon').style.display = isOpen ? 'block' : 'none';

        if (isOpen) {
            inputField.focus();
        }
    }

    // Event Listeners
    toggleBtn.addEventListener('click', toggleChat);
    minimizeBtn.addEventListener('click', toggleChat);

    sendBtn.addEventListener('click', handleUserInput);

    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserInput();
        }
    });

    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            inputField.value = btn.dataset.query;
            handleUserInput();
        });
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) {
            toggleChat();
        }
    });

    console.log('Cricbuzz AI Assistant loaded!');
})();
