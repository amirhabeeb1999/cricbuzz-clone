/* ==========================================
   Google Sites Clone - JavaScript
   All interactions and state management
   ========================================== */

// ==========================================
// MOCK DATA - Structured for future API integration
// ==========================================

const sitesData = {
    // User's recent sites
    sites: [
        {
            id: 1,
            name: 'Untitled site',
            openedDate: 'Opened 4 Jan 2026',
            owner: 'me',
            previewStyle: 'preview-purple',
            shared: false
        },
        {
            id: 2,
            name: 'Untitled site',
            openedDate: '26 Oct 2025',
            owner: 'me',
            previewStyle: 'preview-dark-blue',
            shared: false
        },
        {
            id: 3,
            name: 'Untitled site',
            openedDate: '29 Jun 2025',
            owner: 'me',
            previewStyle: 'preview-dark-stars',
            shared: false
        },
        {
            id: 4,
            name: 'Copy of Untitled site',
            openedDate: 'Opened 1 Jun 2025',
            owner: 'me',
            previewStyle: 'preview-portfolio',
            shared: true
        },
        {
            id: 5,
            name: 'Portfolio',
            openedDate: 'Opened 1 Jun 2025',
            owner: 'me',
            previewStyle: 'preview-light',
            shared: false
        }
    ],

    // Template types
    templates: [
        { id: 'blank', name: 'Blank site' },
        { id: 'portfolio', name: 'Portfolio' },
        { id: 'family', name: 'Family Update' },
        { id: 'event', name: 'Event' },
        { id: 'help', name: 'Help centre' },
        { id: 'project', name: 'Project' }
    ]
};

// ==========================================
// STATE MANAGEMENT
// ==========================================

let state = {
    sites: [...sitesData.sites],
    currentView: 'grid', // 'grid' or 'list'
    ownerFilter: 'anyone', // 'anyone', 'me', 'others'
    searchQuery: '',
    isSideNavOpen: false,
    isAppsPopupOpen: false,
    isProfilePopupOpen: false,
    isOwnerDropdownOpen: false,
    selectedTemplate: null,
    currentSite: null,
    isEditorOpen: false
};

// ==========================================
// DOM ELEMENTS
// ==========================================

const DOM = {
    sitesGrid: document.getElementById('sitesGrid'),
    searchInput: document.getElementById('searchInput'),
    sideNav: document.getElementById('sideNav'),
    toast: document.getElementById('toast'),
    newSiteModal: document.getElementById('newSiteModal'),
    siteEditor: document.getElementById('siteEditor'),
    appsPopup: document.getElementById('appsPopup'),
    profilePopup: document.getElementById('profilePopup'),
    ownerDropdown: document.getElementById('ownerDropdown'),
    ownerMenu: document.getElementById('ownerMenu'),
    ownerText: document.getElementById('ownerText'),
    gridViewBtn: document.getElementById('gridViewBtn'),
    listViewBtn: document.getElementById('listViewBtn'),
    siteTitleInput: document.getElementById('siteTitleInput'),
    siteName: document.getElementById('siteName')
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
 * Close all popups
 */
function closeAllPopups() {
    state.isAppsPopupOpen = false;
    state.isProfilePopupOpen = false;
    state.isOwnerDropdownOpen = false;
    DOM.appsPopup?.classList.remove('open');
    DOM.profilePopup?.classList.remove('open');
    DOM.ownerMenu?.classList.remove('open');
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================

/**
 * Render the sites grid
 */
function renderSites() {
    console.log('[Render] Rendering sites grid');

    let filteredSites = state.sites;

    // Apply owner filter
    if (state.ownerFilter === 'me') {
        filteredSites = filteredSites.filter(site => site.owner === 'me');
    } else if (state.ownerFilter === 'others') {
        filteredSites = filteredSites.filter(site => site.owner !== 'me');
    }

    // Apply search filter
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filteredSites = filteredSites.filter(site =>
            site.name.toLowerCase().includes(query)
        );
    }

    DOM.sitesGrid.innerHTML = filteredSites.map(site => `
        <div class="site-card" onclick="openSite(${site.id})">
            <div class="site-preview">
                <div class="site-preview-content ${site.previewStyle}"></div>
            </div>
            <div class="site-info">
                <div class="site-actions">
                    <div class="site-name">${site.name}</div>
                    <button class="icon-btn site-menu-btn" onclick="event.stopPropagation(); handleSiteMenu(${site.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#5f6368">
                            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                        </svg>
                    </button>
                </div>
                <div class="site-meta">
                    <div class="site-icons">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#5f6368">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
                        </svg>
                        ${site.shared ? `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#5f6368">
                                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                            </svg>
                        ` : ''}
                    </div>
                    <span>${site.openedDate}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// HEADER HANDLERS
// ==========================================

/**
 * Handle hamburger menu click
 */
function handleHamburger() {
    console.log('[Button Click] Hamburger menu clicked');
    state.isSideNavOpen = !state.isSideNavOpen;
    DOM.sideNav.classList.toggle('open', state.isSideNavOpen);
    showToast(state.isSideNavOpen ? 'Navigation opened' : 'Navigation closed');
}

/**
 * Handle logo click
 */
function handleLogo() {
    console.log('[Button Click] Logo clicked');
    showToast('Returning to Sites home');
    closeSiteEditor();
}

/**
 * Focus search input
 */
function focusSearch() {
    console.log('[Action] Search box focused');
    DOM.searchInput.focus();
}

/**
 * Handle search input
 */
function handleSearchInput() {
    state.searchQuery = DOM.searchInput.value;
    console.log('[Search] Query:', state.searchQuery);
    renderSites();
}

/**
 * Handle apps button click
 */
function handleApps() {
    console.log('[Button Click] Apps button clicked');
    closeAllPopups();
    state.isAppsPopupOpen = !state.isAppsPopupOpen;
    DOM.appsPopup.classList.toggle('open', state.isAppsPopupOpen);
}

/**
 * Handle profile button click
 */
function handleProfile() {
    console.log('[Button Click] Profile button clicked');
    closeAllPopups();
    state.isProfilePopupOpen = !state.isProfilePopupOpen;
    DOM.profilePopup.classList.toggle('open', state.isProfilePopupOpen);
}

// ==========================================
// NAVIGATION HANDLERS
// ==========================================

/**
 * Handle navigation item click
 */
function handleNavItem(item) {
    console.log('[Button Click] Nav item clicked:', item);
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');
    showToast(`Viewing ${item}`);
}

// ==========================================
// TEMPLATES HANDLERS
// ==========================================

/**
 * Handle template gallery button
 */
function handleTemplateGallery() {
    console.log('[Button Click] Template gallery clicked');
    showToast('Opening template gallery...');
}

/**
 * Handle more templates button
 */
function handleMoreTemplates() {
    console.log('[Button Click] More templates clicked');
    showToast('More template options');
}

/**
 * Create new site from template
 */
function createNewSite(templateType) {
    console.log('[Button Click] Create new site:', templateType);
    state.selectedTemplate = templateType;
    DOM.siteName.value = 'Untitled site';
    DOM.newSiteModal.classList.add('open');
}

/**
 * Close new site modal
 */
function closeNewSiteModal() {
    console.log('[Button Click] Close new site modal');
    DOM.newSiteModal.classList.remove('open');
    state.selectedTemplate = null;
}

/**
 * Confirm create site
 */
function confirmCreateSite() {
    const siteName = DOM.siteName.value || 'Untitled site';
    console.log('[Action] Creating site:', siteName, 'Template:', state.selectedTemplate);

    // Add new site to state
    const newSite = {
        id: Date.now(),
        name: siteName,
        openedDate: 'Just now',
        owner: 'me',
        previewStyle: 'preview-purple',
        shared: false
    };

    state.sites.unshift(newSite);
    state.currentSite = newSite;

    closeNewSiteModal();
    showToast(`Created "${siteName}"`);

    // Open editor
    openSiteEditor(newSite);
    renderSites();
}

// ==========================================
// RECENT SITES HANDLERS
// ==========================================

/**
 * Handle owner dropdown
 */
function handleOwnerDropdown() {
    console.log('[Button Click] Owner dropdown clicked');
    state.isOwnerDropdownOpen = !state.isOwnerDropdownOpen;
    DOM.ownerMenu.classList.toggle('open', state.isOwnerDropdownOpen);
}

/**
 * Select owner filter
 */
function selectOwner(owner) {
    console.log('[Button Click] Owner selected:', owner);
    state.ownerFilter = owner;

    const labels = {
        'anyone': 'Owned by anyone',
        'me': 'Owned by me',
        'others': 'Not owned by me'
    };

    DOM.ownerText.textContent = labels[owner];
    DOM.ownerMenu.classList.remove('open');
    state.isOwnerDropdownOpen = false;

    renderSites();
    showToast(`Filter: ${labels[owner]}`);
}

/**
 * Set view mode
 */
function setView(view) {
    console.log('[Button Click] View changed to:', view);
    state.currentView = view;

    DOM.gridViewBtn.classList.toggle('active', view === 'grid');
    DOM.listViewBtn.classList.toggle('active', view === 'list');

    showToast(`${view === 'grid' ? 'Grid' : 'List'} view`);
}

/**
 * Handle sort button
 */
function handleSort() {
    console.log('[Button Click] Sort clicked');
    showToast('Sort options');
}

/**
 * Open a site
 */
function openSite(siteId) {
    console.log('[Button Click] Open site:', siteId);
    const site = state.sites.find(s => s.id === siteId);
    if (site) {
        state.currentSite = site;
        openSiteEditor(site);
    }
}

/**
 * Handle site menu
 */
function handleSiteMenu(siteId) {
    console.log('[Button Click] Site menu clicked:', siteId);
    showToast('Site options: Rename, Duplicate, Remove...');
}

// ==========================================
// SITE EDITOR HANDLERS
// ==========================================

/**
 * Open site editor
 */
function openSiteEditor(site) {
    console.log('[Action] Opening editor for:', site.name);
    state.isEditorOpen = true;
    DOM.siteTitleInput.value = site.name;
    DOM.siteEditor.classList.add('open');
}

/**
 * Close site editor
 */
function closeSiteEditor() {
    console.log('[Button Click] Close editor');
    state.isEditorOpen = false;
    state.currentSite = null;
    DOM.siteEditor.classList.remove('open');
}

/**
 * Handle site title change
 */
function handleSiteTitleChange() {
    const newTitle = DOM.siteTitleInput.value;
    console.log('[Action] Site title changed to:', newTitle);
    if (state.currentSite) {
        state.currentSite.name = newTitle;
        renderSites();
        showToast('Site renamed');
    }
}

/**
 * Handle undo
 */
function handleUndo() {
    console.log('[Button Click] Undo clicked');
    showToast('Undo');
}

/**
 * Handle redo
 */
function handleRedo() {
    console.log('[Button Click] Redo clicked');
    showToast('Redo');
}

/**
 * Handle preview
 */
function handlePreview() {
    console.log('[Button Click] Preview clicked');
    showToast('Opening preview...');
}

/**
 * Handle share
 */
function handleShare() {
    console.log('[Button Click] Share clicked');
    showToast('Share settings');
}

/**
 * Handle publish
 */
function handlePublish() {
    console.log('[Button Click] Publish clicked');
    showToast('Publishing site...');
}

/**
 * Handle editor more options
 */
function handleEditorMore() {
    console.log('[Button Click] Editor more options clicked');
    showToast('More options: Settings, Version history, Trash...');
}

/**
 * Handle sidebar tab
 */
function handleSidebarTab(tab) {
    console.log('[Button Click] Sidebar tab clicked:', tab);
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    showToast(`${tab.charAt(0).toUpperCase() + tab.slice(1)} panel`);
}

/**
 * Insert element
 */
function insertElement(type) {
    console.log('[Button Click] Insert element:', type);
    showToast(`Inserting ${type}...`);
}

// ==========================================
// APPS POPUP HANDLERS
// ==========================================

/**
 * Handle app click
 */
function handleAppClick(app) {
    console.log('[Button Click] App clicked:', app);
    closeAllPopups();
    showToast(`Opening ${app}...`);
}

/**
 * Handle more apps
 */
function handleMoreApps() {
    console.log('[Button Click] More apps clicked');
    showToast('More Google apps...');
}

// ==========================================
// PROFILE POPUP HANDLERS
// ==========================================

/**
 * Handle manage account
 */
function handleManageAccount() {
    console.log('[Button Click] Manage account clicked');
    closeAllPopups();
    showToast('Opening Google Account settings...');
}

/**
 * Handle add account
 */
function handleAddAccount() {
    console.log('[Button Click] Add account clicked');
    closeAllPopups();
    showToast('Add another account...');
}

/**
 * Handle sign out
 */
function handleSignOut() {
    console.log('[Button Click] Sign out clicked');
    closeAllPopups();
    showToast('Signing out...');
}

// ==========================================
// GLOBAL EVENT LISTENERS
// ==========================================

// Close popups when clicking outside
document.addEventListener('click', (e) => {
    // Close apps popup if clicking outside
    if (state.isAppsPopupOpen &&
        !DOM.appsPopup.contains(e.target) &&
        !e.target.closest('#appsBtn')) {
        state.isAppsPopupOpen = false;
        DOM.appsPopup.classList.remove('open');
    }

    // Close profile popup if clicking outside
    if (state.isProfilePopupOpen &&
        !DOM.profilePopup.contains(e.target) &&
        !e.target.closest('#profileBtn')) {
        state.isProfilePopupOpen = false;
        DOM.profilePopup.classList.remove('open');
    }

    // Close owner dropdown if clicking outside
    if (state.isOwnerDropdownOpen &&
        !DOM.ownerDropdown.contains(e.target)) {
        state.isOwnerDropdownOpen = false;
        DOM.ownerMenu.classList.remove('open');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to close modals/editor
    if (e.key === 'Escape') {
        if (state.isEditorOpen) {
            closeSiteEditor();
        } else if (DOM.newSiteModal.classList.contains('open')) {
            closeNewSiteModal();
        }
        closeAllPopups();
    }

    // Ctrl+K or Cmd+K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        focusSearch();
    }
});

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
    console.log('==========================================');
    console.log('[App] Google Sites Clone initialized');
    console.log('[App] Loaded', state.sites.length, 'sites');
    console.log('[App] All buttons have console.log debugging');
    console.log('==========================================');

    renderSites();

    console.log('[App] Ready for interactions!');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
