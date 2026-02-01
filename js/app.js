/**
 * Cricbuzz Clone - Main Application JavaScript
 * Handles all UI interactions and dynamic content
 */

(function () {
    'use strict';

    // DOM Elements
    const elements = {
        matchesTrack: document.getElementById('matchesTrack'),
        newsList: document.getElementById('newsList'),
        featuredNews: document.getElementById('featuredNews'),
        mobileMenuOverlay: document.getElementById('mobileMenuOverlay'),
        matchModal: document.getElementById('matchModal'),
        modalTitle: document.getElementById('modalTitle'),
        modalTabContent: document.getElementById('modalTabContent')
    };

    // State
    let currentPage = 'home';
    let currentMatchId = null;

    // Initialize App
    function init() {
        console.log('Cricbuzz Clone Initializing...');

        try {
            if (!window.CricbuzzData) {
                console.error('CricbuzzData not loaded!');
                return;
            }

            renderMatchCards();
            console.log('Match cards rendered');

            renderNews();
            console.log('News rendered');

            setupEventListeners();
            console.log('Event listeners attached');

            setupCarousel();
            console.log('Carousel setup complete');

            console.log('Cricbuzz Clone Ready! All buttons should work now.');
        } catch (error) {
            console.error('Initialization error:', error);
        }
    }

    // Render Match Cards
    function renderMatchCards() {
        const { MATCHES } = window.CricbuzzData;

        elements.matchesTrack.innerHTML = MATCHES.map(match => `
            <div class="match-card" data-match-id="${match.id}">
                <div class="match-banner" style="background: ${match.bannerBg}">
                    <span class="match-format ${match.format}">${match.format.toUpperCase()}</span>
                    ${match.hasVideo ? `
                        <button class="watch-now-btn">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                            WATCH NOW
                        </button>
                    ` : ''}
                </div>
                <div class="match-info">
                    <div class="match-teams">
                        <div class="team-row">
                            <span class="team-name">
                                <span class="team-flag-emoji">${match.team1.flag}</span>
                                ${match.team1.name}
                            </span>
                            <span class="team-score ${match.team1.isWinner ? 'winner' : ''}">${match.team1.score || ''} ${match.team1.overs ? `(${match.team1.overs})` : ''}</span>
                        </div>
                        <div class="team-row">
                            <span class="team-name">
                                <span class="team-flag-emoji">${match.team2.flag}</span>
                                ${match.team2.name}
                            </span>
                            <span class="team-score ${match.team2.isWinner ? 'winner' : ''}">${match.team2.score || ''} ${match.team2.overs ? `(${match.team2.overs})` : ''}</span>
                        </div>
                    </div>
                    <div class="match-status ${match.status}">${match.result}</div>
                </div>
                <div class="match-actions">
                    ${match.actions.map(action => `
                        <button class="match-action-btn" data-action="${action.toLowerCase()}">${action}</button>
                    `).join('')}
                </div>
            </div>
        `).join('');

        // Add click listeners to match cards
        document.querySelectorAll('.match-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.match-action-btn') && !e.target.closest('.watch-now-btn')) {
                    openMatchDetail(card.dataset.matchId);
                }
            });
        });
    }

    // Render News
    function renderNews() {
        const { NEWS } = window.CricbuzzData;

        // Sidebar news (non-featured)
        const sidebarNews = NEWS.filter(n => !n.featured);
        elements.newsList.innerHTML = sidebarNews.slice(0, 5).map(news => `
            <div class="news-item" data-news-id="${news.id}">
                <div class="news-item-title">${news.title}</div>
                <div class="news-item-time">${news.timestamp}</div>
            </div>
        `).join('');

        // Featured news
        const featured = NEWS.find(n => n.featured);
        if (featured) {
            elements.featuredNews.innerHTML = `
                <div class="featured-label">${featured.category}</div>
                <div class="featured-article" data-news-id="${featured.id}">
                    <img src="${featured.image}" alt="${featured.title}" class="featured-image" onerror="this.style.background='linear-gradient(135deg, #1a5f2a 0%, #0d3d18 100%)'; this.style.display='flex';">
                    <h3 class="featured-title">${featured.title}</h3>
                </div>
            `;
        }

        // Add click listeners to news items
        document.querySelectorAll('.news-item, .featured-article').forEach(item => {
            item.addEventListener('click', () => {
                showNewsDetail(item.dataset.newsId);
            });
        });
    }

    // Setup Event Listeners
    function setupEventListeners() {
        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav a');
        console.log('Found', navLinks.length, 'navigation links');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                console.log('Nav clicked:', page);
                if (page) {
                    navigateTo(page);
                    closeMobileMenu();
                }
            });
        });

        // Ticker items
        document.querySelectorAll('.ticker-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Ticker clicked:', item.dataset.match);
                document.querySelectorAll('.ticker-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                const matchId = item.dataset.match;
                if (matchId) {
                    scrollToMatch(matchId);
                }
            });
        });

        // Quick access pills
        document.querySelectorAll('.quick-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                console.log('Quick pill clicked:', pill.dataset.filter);
                document.querySelectorAll('.quick-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                filterContent(pill.dataset.filter);
            });
        });

        // Mobile menu
        document.querySelector('.mobile-menu-btn')?.addEventListener('click', () => {
            console.log('Mobile menu button clicked');
            openMobileMenu();
        });
        document.querySelector('.mobile-menu-close')?.addEventListener('click', () => {
            console.log('Mobile menu close clicked');
            closeMobileMenu();
        });
        elements.mobileMenuOverlay?.addEventListener('click', (e) => {
            if (e.target === elements.mobileMenuOverlay) {
                closeMobileMenu();
            }
        });

        // Modal close
        document.querySelector('.modal-close')?.addEventListener('click', () => {
            console.log('Modal close clicked');
            closeMatchModal();
        });
        elements.matchModal?.addEventListener('click', (e) => {
            if (e.target === elements.matchModal) {
                closeMatchModal();
            }
        });

        // Modal tabs
        document.querySelectorAll('.modal-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                console.log('Modal tab clicked:', tab.dataset.tab);
                document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderModalTab(tab.dataset.tab);
            });
        });

        // Match action buttons - using event delegation
        document.addEventListener('click', (e) => {
            const actionBtn = e.target.closest('.match-action-btn');
            if (actionBtn) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Match action clicked:', actionBtn.dataset.action);
                handleMatchAction(actionBtn.dataset.action, actionBtn.closest('.match-card')?.dataset.matchId);
            }

            // Watch now button
            const watchBtn = e.target.closest('.watch-now-btn');
            if (watchBtn) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Watch now clicked');
                alert('Opening video stream...');
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMatchModal();
                closeMobileMenu();
            }
        });
    }

    // Setup Carousel
    function setupCarousel() {
        const prevBtn = document.querySelector('.carousel-prev');
        const nextBtn = document.querySelector('.carousel-next');
        const track = elements.matchesTrack;
        const cardWidth = 332; // card width + gap

        prevBtn?.addEventListener('click', () => {
            track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });

        nextBtn?.addEventListener('click', () => {
            track.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });

        // Update button states on scroll
        track?.addEventListener('scroll', () => {
            prevBtn.disabled = track.scrollLeft <= 0;
            nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 10;
        });
    }

    // Navigation
    function navigateTo(page) {
        currentPage = page;

        // Update nav active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        // Handle page content
        switch (page) {
            case 'live-scores':
                showLiveScores();
                break;
            case 'schedule':
                showSchedule();
                break;
            case 'news':
                showNewsPage();
                break;
            case 'series':
                showSeries();
                break;
            case 'teams':
                showTeams();
                break;
            case 'rankings':
                showRankings();
                break;
            case 'archives':
                showArchives();
                break;
            case 'videos':
                showVideos();
                break;
            default:
                showHome();
        }
    }

    // Page Renderers
    function showHome() {
        // Already rendered by default
        document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    }

    function showLiveScores() {
        const { MATCHES } = window.CricbuzzData;
        const liveMatches = MATCHES.filter(m => m.status === 'live');

        showPageSection('Live Scores', `
            <div class="matches-list">
                ${liveMatches.length > 0 ? liveMatches.map(match => renderMatchListItem(match)).join('') : '<p>No live matches currently</p>'}
            </div>
        `);
    }

    function showSchedule() {
        const { SCHEDULE } = window.CricbuzzData;

        showPageSection('Schedule', `
            <div class="schedule-list">
                ${SCHEDULE.map(item => `
                    <div class="schedule-item">
                        <div class="schedule-date">
                            <div class="schedule-day">${item.date}</div>
                            <div class="schedule-month">${item.month}</div>
                        </div>
                        <div class="schedule-match">
                            <div class="schedule-teams">${item.match}</div>
                            <div class="schedule-venue">${item.venue}</div>
                        </div>
                        <div class="schedule-time">${item.time}</div>
                    </div>
                `).join('')}
            </div>
        `);
    }

    function showNewsPage() {
        const { NEWS } = window.CricbuzzData;

        showPageSection('All News', `
            <div class="news-list-page">
                ${NEWS.map(news => `
                    <div class="news-item" data-news-id="${news.id}" style="padding: 16px; border-bottom: 1px solid #eee; cursor: pointer;">
                        <div class="news-item-title" style="font-size: 14px; margin-bottom: 6px;">${news.title}</div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 11px; color: #999;">${news.timestamp}</span>
                            <span style="font-size: 10px; color: var(--header-bg); text-transform: uppercase;">${news.category}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `);

        // Re-attach event listeners
        document.querySelectorAll('.news-list-page .news-item').forEach(item => {
            item.addEventListener('click', () => showNewsDetail(item.dataset.newsId));
        });
    }

    function showSeries() {
        const { SERIES } = window.CricbuzzData;

        showPageSection('All Series', `
            <div class="series-list">
                ${SERIES.map(series => `
                    <div class="series-item" data-series-id="${series.id}">
                        <div>
                            <div class="series-name">${series.name}</div>
                            <div class="series-dates">${series.dates}</div>
                        </div>
                        <span style="font-size: 11px; color: var(--header-bg);">${series.format}</span>
                    </div>
                `).join('')}
            </div>
        `);
    }

    function showTeams() {
        const { TEAMS } = window.CricbuzzData;

        showPageSection('Teams', `
            <div class="teams-grid">
                ${TEAMS.map(team => `
                    <div class="team-card" data-team-id="${team.id}">
                        <span class="team-card-flag">${team.flag}</span>
                        <span class="team-card-name">${team.name}</span>
                    </div>
                `).join('')}
            </div>
        `);
    }

    function showRankings() {
        showPageSection('ICC Rankings', `
            <div class="rankings-tabs" style="display: flex; gap: 12px; margin-bottom: 20px;">
                <button class="ranking-tab active" style="padding: 8px 16px; background: var(--header-bg); color: white; border-radius: 4px;">Test</button>
                <button class="ranking-tab" style="padding: 8px 16px; background: #f0f0f0; border-radius: 4px;">ODI</button>
                <button class="ranking-tab" style="padding: 8px 16px; background: #f0f0f0; border-radius: 4px;">T20I</button>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f5f5f5;">
                        <th style="padding: 12px; text-align: left;">Rank</th>
                        <th style="padding: 12px; text-align: left;">Team</th>
                        <th style="padding: 12px; text-align: left;">Rating</th>
                        <th style="padding: 12px; text-align: left;">Points</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #eee;"><td style="padding: 12px;">1</td><td>🇮🇳 India</td><td>121</td><td>3660</td></tr>
                    <tr style="border-bottom: 1px solid #eee;"><td style="padding: 12px;">2</td><td>🇦🇺 Australia</td><td>116</td><td>3494</td></tr>
                    <tr style="border-bottom: 1px solid #eee;"><td style="padding: 12px;">3</td><td>🏴󠁧󠁢󠁥󠁮󠁧󠁿 England</td><td>105</td><td>3158</td></tr>
                    <tr style="border-bottom: 1px solid #eee;"><td style="padding: 12px;">4</td><td>🇿🇦 South Africa</td><td>97</td><td>2902</td></tr>
                    <tr style="border-bottom: 1px solid #eee;"><td style="padding: 12px;">5</td><td>🇳🇿 New Zealand</td><td>90</td><td>2712</td></tr>
                </tbody>
            </table>
        `);
    }

    function showArchives() {
        showPageSection('Archives', `
            <p style="color: var(--text-secondary);">Browse historical match data and statistics.</p>
            <div style="margin-top: 20px;">
                <h3 style="font-size: 14px; margin-bottom: 12px;">Browse by Year</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${[2026, 2025, 2024, 2023, 2022, 2021, 2020].map(year => `
                        <button style="padding: 8px 16px; background: #f0f0f0; border-radius: 4px; font-size: 13px;">${year}</button>
                    `).join('')}
                </div>
            </div>
        `);
    }

    function showVideos() {
        showPageSection('Videos', `
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px;">
                ${['Match Highlights', 'Expert Analysis', 'Press Conferences', 'Classic Matches'].map(cat => `
                    <div style="background: #f9f9f9; padding: 40px 20px; text-align: center; border-radius: 8px; cursor: pointer;">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" style="margin: 0 auto 12px;">
                            <circle cx="12" cy="12" r="10" stroke="#046a38" stroke-width="2"/>
                            <path d="M10 8l6 4-6 4V8z" fill="#046a38"/>
                        </svg>
                        <div style="font-weight: 600;">${cat}</div>
                    </div>
                `).join('')}
            </div>
        `);
    }

    // Helper function to show page sections
    function showPageSection(title, content) {
        // Remove existing page sections
        document.querySelectorAll('.page-section').forEach(s => s.remove());

        const section = document.createElement('section');
        section.className = 'page-section active';
        section.innerHTML = `
            <h1 class="page-title">${title}</h1>
            ${content}
        `;

        document.querySelector('.main-content').appendChild(section);
    }

    // Match Detail Modal
    function openMatchDetail(matchId) {
        const { MATCHES } = window.CricbuzzData;
        const match = MATCHES.find(m => m.id === matchId);

        if (!match) return;

        currentMatchId = matchId;
        elements.modalTitle.textContent = `${match.team1.name} vs ${match.team2.name}`;

        // Reset tabs
        document.querySelectorAll('.modal-tab').forEach((t, i) => {
            t.classList.toggle('active', i === 0);
        });

        renderModalTab('scorecard');
        elements.matchModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMatchModal() {
        elements.matchModal?.classList.remove('active');
        document.body.style.overflow = '';
        currentMatchId = null;
    }

    function renderModalTab(tab) {
        const { MATCHES, COMMENTARY, SCORECARDS } = window.CricbuzzData;
        const match = MATCHES.find(m => m.id === currentMatchId);

        if (!match) return;

        let content = '';

        switch (tab) {
            case 'scorecard':
                const scorecard = SCORECARDS[currentMatchId];
                if (scorecard) {
                    content = `
                        <div class="scorecard">
                            <h3 style="font-size: 14px; margin-bottom: 12px; color: var(--header-bg);">${scorecard.team1.name} - ${scorecard.team1.total}</h3>
                            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px;">
                                <thead>
                                    <tr style="background: #f5f5f5;">
                                        <th style="padding: 8px; text-align: left;">Batsman</th>
                                        <th style="padding: 8px; text-align: left;">Dismissal</th>
                                        <th style="padding: 8px; text-align: center;">R</th>
                                        <th style="padding: 8px; text-align: center;">B</th>
                                        <th style="padding: 8px; text-align: center;">4s</th>
                                        <th style="padding: 8px; text-align: center;">6s</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${scorecard.team1.innings.map(b => `
                                        <tr style="border-bottom: 1px solid #eee;">
                                            <td style="padding: 8px;">${b.batsman}</td>
                                            <td style="padding: 8px; color: #666;">${b.dismissal}</td>
                                            <td style="padding: 8px; text-align: center; font-weight: 600;">${b.runs}</td>
                                            <td style="padding: 8px; text-align: center;">${b.balls}</td>
                                            <td style="padding: 8px; text-align: center;">${b.fours}</td>
                                            <td style="padding: 8px; text-align: center;">${b.sixes}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                            <h3 style="font-size: 14px; margin-bottom: 12px; color: var(--header-bg);">${scorecard.team2.name} - ${scorecard.team2.total}</h3>
                            <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                                <thead>
                                    <tr style="background: #f5f5f5;">
                                        <th style="padding: 8px; text-align: left;">Batsman</th>
                                        <th style="padding: 8px; text-align: left;">Dismissal</th>
                                        <th style="padding: 8px; text-align: center;">R</th>
                                        <th style="padding: 8px; text-align: center;">B</th>
                                        <th style="padding: 8px; text-align: center;">4s</th>
                                        <th style="padding: 8px; text-align: center;">6s</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${scorecard.team2.innings.map(b => `
                                        <tr style="border-bottom: 1px solid #eee;">
                                            <td style="padding: 8px;">${b.batsman}</td>
                                            <td style="padding: 8px; color: #666;">${b.dismissal}</td>
                                            <td style="padding: 8px; text-align: center; font-weight: 600;">${b.runs}</td>
                                            <td style="padding: 8px; text-align: center;">${b.balls}</td>
                                            <td style="padding: 8px; text-align: center;">${b.fours}</td>
                                            <td style="padding: 8px; text-align: center;">${b.sixes}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    `;
                } else {
                    content = '<p style="color: #666;">Scorecard not available for this match.</p>';
                }
                break;

            case 'commentary':
                const commentary = COMMENTARY[currentMatchId];
                if (commentary) {
                    content = `
                        <div class="commentary-list">
                            ${commentary.map(c => `
                                <div style="padding: 12px 0; border-bottom: 1px solid #eee;">
                                    <span style="display: inline-block; width: 50px; font-weight: 600; color: var(--header-bg);">${c.over}</span>
                                    ${c.event ? `<span style="display: inline-block; background: ${c.event === 'FOUR' ? '#4caf50' : c.event === 'SIX' ? '#f44336' : '#2196f3'}; color: white; padding: 2px 8px; border-radius: 3px; font-size: 10px; margin-right: 8px;">${c.event}</span>` : ''}
                                    <span style="color: #333;">${c.text}</span>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else {
                    content = '<p style="color: #666;">Commentary not available for this match.</p>';
                }
                break;

            case 'squads':
                content = `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div>
                            <h3 style="font-size: 14px; margin-bottom: 12px; color: var(--header-bg);">${match.team1.fullName}</h3>
                            <ul style="font-size: 13px;">
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Captain Name (c)</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Wicket Keeper (wk)</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 1</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 2</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 3</li>
                            </ul>
                        </div>
                        <div>
                            <h3 style="font-size: 14px; margin-bottom: 12px; color: var(--header-bg);">${match.team2.fullName}</h3>
                            <ul style="font-size: 13px;">
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Captain Name (c)</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Wicket Keeper (wk)</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 1</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 2</li>
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee;">Player 3</li>
                            </ul>
                        </div>
                    </div>
                `;
                break;

            case 'info':
                content = `
                    <div style="font-size: 13px;">
                        <div style="display: flex; padding: 12px 0; border-bottom: 1px solid #eee;">
                            <span style="width: 120px; color: #666;">Series</span>
                            <span style="font-weight: 500;">${match.series}</span>
                        </div>
                        <div style="display: flex; padding: 12px 0; border-bottom: 1px solid #eee;">
                            <span style="width: 120px; color: #666;">Match</span>
                            <span style="font-weight: 500;">${match.matchNo}</span>
                        </div>
                        <div style="display: flex; padding: 12px 0; border-bottom: 1px solid #eee;">
                            <span style="width: 120px; color: #666;">Venue</span>
                            <span style="font-weight: 500;">${match.venue}</span>
                        </div>
                        <div style="display: flex; padding: 12px 0; border-bottom: 1px solid #eee;">
                            <span style="width: 120px; color: #666;">Format</span>
                            <span style="font-weight: 500;">${match.format.toUpperCase()}</span>
                        </div>
                        <div style="display: flex; padding: 12px 0; border-bottom: 1px solid #eee;">
                            <span style="width: 120px; color: #666;">Status</span>
                            <span style="font-weight: 500; color: var(--header-bg);">${match.status.charAt(0).toUpperCase() + match.status.slice(1)}</span>
                        </div>
                    </div>
                `;
                break;
        }

        elements.modalTabContent.innerHTML = content;
    }

    // News Detail
    function showNewsDetail(newsId) {
        const { NEWS } = window.CricbuzzData;
        const news = NEWS.find(n => n.id === newsId);

        if (!news) return;

        showPageSection(news.category, `
            <div class="news-detail">
                <div class="news-detail-header">
                    <h1 class="news-detail-title">${news.title}</h1>
                    <div class="news-detail-meta">${news.timestamp}</div>
                </div>
                ${news.image ? `<img src="${news.image}" alt="${news.title}" class="news-detail-image">` : ''}
                <div class="news-detail-body">
                    <p>${news.content}</p>
                    <p>This is placeholder content for the full news article. In a production environment, this would contain the complete article text with proper formatting, quotes, and additional context.</p>
                </div>
            </div>
        `);
    }

    // Match Actions
    function handleMatchAction(action, matchId) {
        switch (action) {
            case 'forecast':
                alert('Opening Match Forecast...');
                break;
            case 'table':
                alert('Opening Points Table...');
                break;
            case 'schedule':
                navigateTo('schedule');
                break;
        }
    }

    // Scroll to match in carousel
    function scrollToMatch(matchKey) {
        const matchMap = {
            'rcbw-dcw': 'match-1',
            'ind-nz': 'match-2',
            'sl-eng': 'match-3',
            'nzu19-indu19': 'match-4',
            'prs-sys': 'match-5'
        };

        const matchId = matchMap[matchKey];
        if (matchId) {
            const card = document.querySelector(`[data-match-id="${matchId}"]`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        }
    }

    // Filter content (Quick Access)
    function filterContent(filter) {
        console.log('Filtering:', filter);
        // Show a notification to user
        const filterNames = {
            'wpl': 'Women\'s Premier League',
            'ind-u19': 'India U19',
            'india-men': 'India Men\'s Team',
            'india-women': 'India Women\'s Team'
        };
        const filterName = filterNames[filter] || filter;

        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = 'position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #046a38; color: white; padding: 12px 24px; border-radius: 8px; z-index: 9999; font-size: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
        notification.textContent = `Filtering by: ${filterName}`;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }

    // Mobile Menu
    function openMobileMenu() {
        elements.mobileMenuOverlay?.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        elements.mobileMenuOverlay?.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Render match list item helper
    function renderMatchListItem(match) {
        return `
            <div class="schedule-item" style="cursor: pointer;" onclick="document.querySelector('[data-match-id=${match.id}]')?.click()">
                <div style="flex: 1;">
                    <div style="font-weight: 600; margin-bottom: 4px;">${match.team1.name} vs ${match.team2.name}</div>
                    <div style="font-size: 12px; color: #666;">${match.series}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 600;">${match.team1.score || '-'} vs ${match.team2.score || '-'}</div>
                    <div style="font-size: 11px; color: ${match.status === 'live' ? '#dc3545' : '#28a745'}">${match.status.toUpperCase()}</div>
                </div>
            </div>
        `;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
