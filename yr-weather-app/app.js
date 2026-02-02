/* ==========================================
   Yr.no Weather App Clone - JavaScript
   All interactions and mock data
   ========================================== */

// ==========================================
// MOCK WEATHER DATA
// Structured for easy API replacement later
// ==========================================

const weatherData = {
    // Weather icons mapping
    icons: {
        sunny: '☀️',
        partlyCloudy: '🌤️',
        cloudy: '☁️',
        rain: '🌧️',
        snow: '❄️',
        snowLight: '🌨️',
        thunderstorm: '⛈️'
    },

    // Cities with 4-day forecast
    cities: [
        {
            id: 1,
            name: 'Oslo',
            favorite: false,
            forecast: [
                { icon: 'partlyCloudy', temp: -5 },
                { icon: 'partlyCloudy', temp: -5 },
                { icon: 'cloudy', temp: -4 },
                { icon: 'cloudy', temp: -4 }
            ]
        },
        {
            id: 2,
            name: 'Trondheim',
            favorite: false,
            forecast: [
                { icon: 'sunny', temp: -4 },
                { icon: 'partlyCloudy', temp: -5 },
                { icon: 'snowLight', temp: -2 },
                { icon: 'sunny', temp: -3 }
            ]
        },
        {
            id: 3,
            name: 'Tromsø',
            favorite: false,
            forecast: [
                { icon: 'cloudy', temp: -2 },
                { icon: 'partlyCloudy', temp: -4 },
                { icon: 'snowLight', temp: -1 },
                { icon: 'cloudy', temp: -1 }
            ]
        },
        {
            id: 4,
            name: 'Berlin',
            favorite: false,
            forecast: [
                { icon: 'cloudy', temp: -8 },
                { icon: 'partlyCloudy', temp: -4 },
                { icon: 'snowLight', temp: -1 },
                { icon: 'snowLight', temp: -3 }
            ]
        },
        {
            id: 5,
            name: 'Tokyo',
            favorite: false,
            forecast: [
                { icon: 'partlyCloudy', temp: 10 },
                { icon: 'sunny', temp: 9 },
                { icon: 'partlyCloudy', temp: 10 },
                { icon: 'cloudy', temp: 13 }
            ]
        }
    ],

    // All available cities for search
    allCities: [
        'Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Tromsø',
        'Kristiansand', 'Drammen', 'Fredrikstad', 'Sandnes', 'Ålesund',
        'Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne',
        'Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Sapporo',
        'London', 'Manchester', 'Birmingham', 'Liverpool', 'Leeds',
        'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice',
        'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
        'Stockholm', 'Gothenburg', 'Malmö', 'Uppsala', 'Västerås',
        'Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Frederiksberg',
        'Helsinki', 'Espoo', 'Tampere', 'Vantaa', 'Oulu'
    ],

    // News items for "Siste fra meteorologene"
    news: [
        {
            id: 1,
            author: 'Meteorologene',
            time: 'I går kl. 05:14',
            content: 'Varslene om snøfokk i Nord-Norge er oppdatert ⚠️\n\nDet blir lokalt kraftig snøfokk i hele Finnmark, på kysten i øst kan det blåse opp i liten til full storm utsatte steder 🌬️',
            hasMap: true
        },
        {
            id: 2,
            author: 'Meteorologene',
            time: '30. jan. kl. 07:48',
            content: 'Det stabile høytrykket vi har over Skandinavia presser lavtrykkene sørover og gir mye ruslevær sørøver i Europa 🌧️ ⚡\n\nFaremeldinger for Europa kan du sjekke på: faremeldinger',
            hasMap: true
        },
        {
            id: 3,
            author: 'Meteorologene',
            time: '30. jan. kl. 05:48',
            content: 'No har været «sett seg» 🧊 ⛷️\n\nDen kalde værtypen med høgtrykk aust for oss held fram også utover neste veke, og det er kuldegradene som vil dominere dei fleste stadane',
            hasMap: true
        },
        {
            id: 4,
            author: 'Meteorologene',
            time: '30. jan. kl. 04:04',
            content: 'Helgeværet Svalbard: Vind og snø! ❄️\n\nLørdag passerer et lavtrykk og gir kuling fra sørøst, senere sørvest, og litt snø 🌨️ 💨 ❄️\n\nSøndag blir det kuling fra vest og snøbyger 🌨️',
            hasMap: true
        }
    ],

    // Weather stories from NRK
    stories: [
        {
            id: 1,
            title: 'Stengjer skulen grunna kulda: – Sat langt inne',
            excerpt: 'Kulda har bite seg fast i Østerdalen og sørlege delar av Trøndelag torsdag.',
            date: 'Publisert torsdag 29. januar',
            image: 'snow-house'
        },
        {
            id: 2,
            title: 'Her var det solrekord i januar – slik blir vinterværet framover',
            excerpt: 'Regnbyen Bergen kan vise til ein heilt ny rekord. No ventar «ny runde» for store delar av landet.',
            date: 'Publisert torsdag 29. januar',
            image: 'mountain-view'
        },
        {
            id: 3,
            title: 'Fikk et sjeldent møte med månen: – Hva søren er dette, tenkte jeg',
            excerpt: 'Fotografen Kurt Sivertsen skulle ta noen vinterbilder i morgentimene i dag. Han fikk et spektakulært møte med månen.',
            date: 'Publisert onsdag 28. januar',
            image: 'moon'
        }
    ]
};

// ==========================================
// STATE MANAGEMENT
// ==========================================

let state = {
    cities: [...weatherData.cities],
    searchQuery: '',
    isSearchOpen: false,
    currentView: 'today', // 'today' or 'week'
    lastRefresh: new Date()
};

// ==========================================
// DOM ELEMENTS
// ==========================================

const DOM = {
    citiesList: document.getElementById('citiesList'),
    newsGrid: document.getElementById('newsGrid'),
    storiesGrid: document.getElementById('storiesGrid'),
    searchModal: document.getElementById('searchModal'),
    searchInput: document.getElementById('searchInput'),
    searchResults: document.getElementById('searchResults'),
    toast: document.getElementById('toast'),
    refreshBtn: document.getElementById('refreshBtn')
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Show toast notification
 * @param {string} message - Message to display
 */
function showToast(message) {
    console.log('[Toast]', message);
    DOM.toast.textContent = message;
    DOM.toast.classList.add('show');
    setTimeout(() => {
        DOM.toast.classList.remove('show');
    }, 3000);
}

/**
 * Get weather icon emoji from icon name
 * @param {string} iconName - Icon identifier
 * @returns {string} Emoji
 */
function getWeatherIcon(iconName) {
    return weatherData.icons[iconName] || '☁️';
}

/**
 * Format temperature with degree symbol
 * @param {number} temp - Temperature value
 * @returns {string} Formatted temperature
 */
function formatTemp(temp) {
    return `${temp}°`;
}

/**
 * Get day names for the next 4 days
 * @returns {string[]} Array of day names
 */
function getDayNames() {
    const days = ['Søndag', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag'];
    const today = new Date();
    const result = [];
    for (let i = 0; i < 4; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        result.push(days[date.getDay()]);
    }
    return result;
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================

/**
 * Render the cities list
 */
function renderCities() {
    console.log('[Render] Rendering cities list');

    // Update day headers
    const dayNames = getDayNames();
    for (let i = 0; i < 4; i++) {
        const header = document.getElementById(`day${i}Header`);
        if (header) header.textContent = dayNames[i];
    }

    // Render city rows
    DOM.citiesList.innerHTML = state.cities.map(city => `
        <div class="city-row" data-city-id="${city.id}">
            <div class="city-name">
                <button class="star-btn ${city.favorite ? 'active' : ''}" 
                        onclick="toggleFavorite(${city.id})" 
                        title="Legg til favoritter">
                    ${city.favorite ? '★' : '☆'}
                </button>
                <span class="city-label">${city.name}</span>
            </div>
            ${city.forecast.map((day, i) => `
                <div class="day-weather">
                    <span class="weather-icon">${getWeatherIcon(day.icon)}</span>
                    <span class="temperature ${day.temp < 0 ? 'negative' : 'positive'}">
                        ${formatTemp(day.temp)}
                    </span>
                </div>
            `).join('')}
            <button class="menu-btn" onclick="handleCityMenu(${city.id})" title="Flere valg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="2"/>
                    <circle cx="12" cy="12" r="2"/>
                    <circle cx="12" cy="19" r="2"/>
                </svg>
            </button>
        </div>
    `).join('');
}

/**
 * Render the news cards
 */
function renderNews() {
    console.log('[Render] Rendering news cards');

    DOM.newsGrid.innerHTML = weatherData.news.map(item => `
        <div class="news-card" onclick="handleNewsClick(${item.id})">
            <div class="news-header">
                <div class="news-author">
                    <div class="news-logo">Yr</div>
                    <div class="news-meta">
                        <div class="news-author-name">${item.author}</div>
                        <div class="news-time">${item.time}</div>
                    </div>
                </div>
                <button class="news-menu" onclick="event.stopPropagation(); handleNewsMenu(${item.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="5" r="2"/>
                        <circle cx="12" cy="12" r="2"/>
                        <circle cx="12" cy="19" r="2"/>
                    </svg>
                </button>
            </div>
            <div class="news-content">${item.content.replace(/\n/g, '<br>')}</div>
            ${item.hasMap ? `
                <div class="news-image">
                    <div style="text-align: center;">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                            <rect x="3" y="3" width="18" height="18" rx="2"/>
                            <path d="M3 9h18M9 21V9"/>
                        </svg>
                        <div style="margin-top: 4px;">Værkart</div>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
}

/**
 * Render the weather stories
 */
function renderStories() {
    console.log('[Render] Rendering weather stories');

    const imageColors = {
        'snow-house': 'linear-gradient(135deg, #a8c8dc, #d4e8f5)',
        'mountain-view': 'linear-gradient(135deg, #7ab8d1, #a8c8dc)',
        'moon': 'linear-gradient(135deg, #2a3a4a, #4a5a6a)'
    };

    DOM.storiesGrid.innerHTML = weatherData.stories.map(story => `
        <div class="story-card" onclick="handleStoryClick(${story.id})">
            <div class="story-image" style="background: ${imageColors[story.image] || imageColors['snow-house']}">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1" opacity="0.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                </svg>
            </div>
            <div class="story-content">
                <div class="story-title">${story.title}</div>
                <div class="story-excerpt">${story.excerpt}</div>
                <div class="story-date">${story.date}</div>
            </div>
        </div>
    `).join('');
}

/**
 * Render search results
 */
function renderSearchResults() {
    const query = state.searchQuery.toLowerCase();

    if (!query) {
        DOM.searchResults.innerHTML = '';
        return;
    }

    const matches = weatherData.allCities.filter(city =>
        city.toLowerCase().includes(query)
    ).slice(0, 8);

    DOM.searchResults.innerHTML = matches.map(city => `
        <div class="search-result-item" onclick="selectCity('${city}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>${city}</span>
        </div>
    `).join('');
}

// ==========================================
// EVENT HANDLERS
// ==========================================

/**
 * Handle login button click
 */
function handleLogin() {
    console.log('[Button Click] Login button clicked');
    showToast('Logg inn-funksjon kommer snart!');
}

/**
 * Handle search button click
 */
function handleSearch() {
    console.log('[Button Click] Search button clicked');
    state.isSearchOpen = true;
    DOM.searchModal.classList.add('active');
    DOM.searchInput.focus();
}

/**
 * Close search modal
 */
function closeSearch() {
    console.log('[Button Click] Close search clicked');
    state.isSearchOpen = false;
    state.searchQuery = '';
    DOM.searchModal.classList.remove('active');
    DOM.searchInput.value = '';
    DOM.searchResults.innerHTML = '';
}

/**
 * Handle search input
 */
function handleSearchInput() {
    state.searchQuery = DOM.searchInput.value;
    console.log('[Search] Query:', state.searchQuery);
    renderSearchResults();
}

/**
 * Select a city from search
 */
function selectCity(cityName) {
    console.log('[Search] City selected:', cityName);

    // Check if city already exists
    const exists = state.cities.some(c => c.name === cityName);

    if (!exists) {
        // Add city with random weather
        const icons = ['sunny', 'partlyCloudy', 'cloudy', 'rain', 'snow'];
        const newCity = {
            id: Date.now(),
            name: cityName,
            favorite: false,
            forecast: Array(4).fill(null).map(() => ({
                icon: icons[Math.floor(Math.random() * icons.length)],
                temp: Math.floor(Math.random() * 30) - 10
            }))
        };
        state.cities.unshift(newCity);
        renderCities();
        showToast(`${cityName} lagt til i Mine steder`);
    } else {
        showToast(`${cityName} er allerede i listen`);
    }

    closeSearch();
}

/**
 * Handle menu button click
 */
function handleMenu() {
    console.log('[Button Click] Menu button clicked');
    showToast('Meny åpnes snart!');
}

/**
 * Handle refresh button click
 */
function handleRefresh() {
    console.log('[Button Click] Refresh button clicked');

    // Add spinning animation
    DOM.refreshBtn.classList.add('spinning');

    // Simulate data refresh
    setTimeout(() => {
        // Update temperatures randomly to simulate refresh
        state.cities = state.cities.map(city => ({
            ...city,
            forecast: city.forecast.map(day => ({
                ...day,
                temp: day.temp + (Math.random() > 0.5 ? 1 : -1)
            }))
        }));

        state.lastRefresh = new Date();
        renderCities();

        DOM.refreshBtn.classList.remove('spinning');
        showToast('Værdataene er oppdatert!');
    }, 1000);
}

/**
 * Toggle city favorite status
 */
function toggleFavorite(cityId) {
    console.log('[Button Click] Toggle favorite for city:', cityId);

    state.cities = state.cities.map(city => {
        if (city.id === cityId) {
            const newFavorite = !city.favorite;
            showToast(newFavorite
                ? `${city.name} lagt til i favoritter ⭐`
                : `${city.name} fjernet fra favoritter`
            );
            return { ...city, favorite: newFavorite };
        }
        return city;
    });

    renderCities();
}

/**
 * Handle city menu button
 */
function handleCityMenu(cityId) {
    console.log('[Button Click] City menu clicked for:', cityId);
    const city = state.cities.find(c => c.id === cityId);
    showToast(`Valg for ${city?.name || 'by'}`);
}

/**
 * Handle action button click
 */
function handleActionButton(action) {
    console.log('[Button Click] Action button clicked:', action);

    // Toggle active state
    const buttons = document.querySelectorAll('.action-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${action.toLowerCase().replace('ø', 'o').replace('å', 'a')}Btn`)?.classList.add('active');

    showToast(`${action} - kommer snart!`);
}

/**
 * Handle "Se flere" link
 */
function handleSeeMore(event) {
    event.preventDefault();
    console.log('[Button Click] See more clicked');
    showToast('Viser flere meteorologmeldinger...');
}

/**
 * Handle news card click
 */
function handleNewsClick(newsId) {
    console.log('[Button Click] News card clicked:', newsId);
    showToast('Åpner fullstendig melding...');
}

/**
 * Handle news menu button
 */
function handleNewsMenu(newsId) {
    console.log('[Button Click] News menu clicked:', newsId);
    showToast('Nyhetsvalg åpnet');
}

/**
 * Handle story card click
 */
function handleStoryClick(storyId) {
    console.log('[Button Click] Story clicked:', storyId);
    const story = weatherData.stories.find(s => s.id === storyId);
    showToast(`Leser: ${story?.title.substring(0, 30)}...`);
}

/**
 * Handle service button click
 */
function handleService(service) {
    console.log('[Button Click] Service clicked:', service);
    showToast(`Åpner ${service}...`);
}

/**
 * Handle footer button click
 */
function handleFooter(action) {
    console.log('[Button Click] Footer action:', action);
    showToast(`${action} - kommer snart!`);
}

/**
 * Handle language button click
 */
function handleLanguage() {
    console.log('[Button Click] Language button clicked');
    showToast('Språkvalg kommer snart!');
}

// ==========================================
// KEYBOARD HANDLERS
// ==========================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isSearchOpen) {
        closeSearch();
    }
});

// Close search when clicking outside
DOM.searchModal?.addEventListener('click', (e) => {
    if (e.target === DOM.searchModal) {
        closeSearch();
    }
});

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
    console.log('[App] Yr.no Weather App initialized');
    console.log('[App] Weather data loaded:', weatherData.cities.length, 'cities');

    renderCities();
    renderNews();
    renderStories();

    console.log('[App] All components rendered successfully');
    console.log('[App] Ready for interactions - all buttons have console.log debugging');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
