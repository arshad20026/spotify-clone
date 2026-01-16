// Sample playlists data
const playlists = [
    {
        title: "Today's Top Hits",
        description: "The most played songs right now",
        songs: [
            { name: "Blinding Lights", artist: "The Weeknd", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", cover: "🎵" },
            { name: "Watermelon Sugar", artist: "Harry Styles", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", cover: "🎵" },
            { name: "Levitating", artist: "Dua Lipa", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", cover: "🎵" },
            { name: "Good 4 U", artist: "Olivia Rodrigo", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", cover: "🎵" },
            { name: "Stay", artist: "The Kid LAROI & Justin Bieber", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", cover: "🎵" }
        ],
        cover: "🎵"
    },
    {
        title: "Rock Classics",
        description: "Rock legends & epic songs",
        songs: [
            { name: "Bohemian Rhapsody", artist: "Queen", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", cover: "🎸" },
            { name: "Stairway to Heaven", artist: "Led Zeppelin", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", cover: "🎸" },
            { name: "Hotel California", artist: "Eagles", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", cover: "🎸" }
        ],
        cover: "🎸"
    },
    {
        title: "Chill Hits",
        description: "Kick back to the best new and recent chill hits",
        songs: [
            { name: "Sunset Dreams", artist: "Chill Vibes", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", cover: "🌅" },
            { name: "Ocean Waves", artist: "Relaxation", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", cover: "🌅" },
            { name: "Peaceful Mind", artist: "Zen Music", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", cover: "🌅" }
        ],
        cover: "🌅"
    },
    {
        title: "Pop Mix",
        description: "The biggest pop songs of the moment",
        songs: [
            { name: "Dance Monkey", artist: "Tones and I", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", cover: "🎤" },
            { name: "Shape of You", artist: "Ed Sheeran", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", cover: "🎤" },
            { name: "Bad Guy", artist: "Billie Eilish", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", cover: "🎤" }
        ],
        cover: "🎤"
    },
    {
        title: "Hip Hop Essentials",
        description: "The best hip hop tracks of all time",
        songs: [
            { name: "Rap God", artist: "Eminem", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", cover: "🎧" },
            { name: "Sicko Mode", artist: "Travis Scott", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", cover: "🎧" },
            { name: "God's Plan", artist: "Drake", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3", cover: "🎧" }
        ],
        cover: "🎧"
    },
    {
        title: "Jazz Vibes",
        description: "Smooth jazz for your soul",
        songs: [
            { name: "Blue Note", artist: "Jazz Masters", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3", cover: "🎷" },
            { name: "Midnight Swing", artist: "Smooth Jazz", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3", cover: "🎷" },
            { name: "City Lights", artist: "Jazz Collective", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3", cover: "🎷" }
        ],
        cover: "🎷"
    }
];

// Audio player state
let currentPlaylist = null;
let currentSongIndex = 0;
let audio = new Audio();
let isPlaying = false;
let currentTime = 0;
let duration = 0;
let volume = 0.5;
let isDragging = false;
let isShuffle = false;
let repeatMode = 0; // 0: off, 1: all, 2: one
let allSongs = []; // For search functionality

// DOM elements
const cardContainer = document.querySelector('.cardContainer');
const songList = document.querySelector('.songList ul');
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('previous');
const seekbar = document.querySelector('.seekbar');
const circle = document.querySelector('.circle');
const songInfo = document.querySelector('.songinfo');
const songTime = document.querySelector('.songtime');
const volumeSlider = document.getElementById('volumeSlider');
const hamburger = document.querySelector('.hamburger');
const closeBtn = document.querySelector('.close');
const leftSidebar = document.querySelector('.left');
const homeLi = document.querySelector('.home ul li:first-child');
const searchLi = document.querySelector('.home ul li:last-child');
const searchInput = document.getElementById('searchInput');
const searchContainer = document.querySelector('.searchContainer');
const pageTitle = document.getElementById('pageTitle');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');

// Initialize
function init() {
    // Flatten all songs for search
    playlists.forEach(playlist => {
        playlist.songs.forEach(song => {
            allSongs.push({...song, playlistTitle: playlist.title});
        });
    });
    
    renderPlaylists();
    setupEventListeners();
    audio.volume = volume;
    volumeSlider.value = volume * 100;
    updateSongInfo();
    updatePlayButton();
    updateShuffleRepeat();
}

// Render playlists
function renderPlaylists(filteredPlaylists = null) {
    const playlistsToRender = filteredPlaylists || playlists;
    cardContainer.innerHTML = '';
    
    if (playlistsToRender.length === 0) {
        cardContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--spotify-light-grey);">No playlists found</div>';
        return;
    }
    
    playlistsToRender.forEach((playlist, index) => {
        const originalIndex = playlists.indexOf(playlist);
        const card = document.createElement('div');
        card.className = 'card';
        const coverStyle = `
            width: 100%;
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 80px;
            border-radius: 8px;
            overflow: hidden;
            margin-bottom: 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        `;
        card.innerHTML = `
            <div style="${coverStyle}">${playlist.cover}</div>
            <h3>${playlist.title}</h3>
            <p>${playlist.description}</p>
            <div class="play">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </div>
        `;
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.play')) {
                openPlaylist(originalIndex !== -1 ? originalIndex : index);
            }
        });
        card.querySelector('.play').addEventListener('click', (e) => {
            e.stopPropagation();
            openPlaylist(originalIndex !== -1 ? originalIndex : index);
        });
        cardContainer.appendChild(card);
    });
}

// Open playlist and show songs
function openPlaylist(index) {
    currentPlaylist = playlists[index];
    currentSongIndex = 0;
    renderSongList();
    playSong(0);
}

// Render song list in library
function renderSongList() {
    if (!currentPlaylist) return;
    
    songList.innerHTML = '';
    currentPlaylist.songs.forEach((song, index) => {
        const li = document.createElement('li');
        const isActive = index === currentSongIndex && isPlaying;
        li.className = isActive ? 'active' : '';
        li.innerHTML = `
            <div class="info">
                <div>${song.name}</div>
                <div style="color: var(--spotify-light-grey); font-size: 11px;">${song.artist}</div>
            </div>
            <div class="playnow">
                <span>${isActive ? '♫' : index + 1}</span>
            </div>
        `;
        li.addEventListener('click', () => playSong(index));
        songList.appendChild(li);
    });
}

// Play song
function playSong(index) {
    if (!currentPlaylist) return;
    
    currentSongIndex = index;
    const song = currentPlaylist.songs[index];
    
    // Remove old event listeners by cloning the audio element
    const oldAudio = audio;
    audio = new Audio();
    audio.volume = volume;
    
    audio.src = song.url;
    audio.load();
    
    audio.addEventListener('loadedmetadata', () => {
        duration = audio.duration;
        updateSeekbar();
        updateTimeDisplay();
    });
    
    audio.addEventListener('ended', () => {
        if (repeatMode === 2) {
            // Repeat one
            playSong(currentSongIndex);
        } else if (repeatMode === 1 || currentSongIndex < currentPlaylist.songs.length - 1) {
            // Repeat all or not last song
            playNext();
        }
    });
    
    audio.addEventListener('error', (e) => {
        console.error('Error loading audio:', e);
        alert('Error loading song. Please try another song.');
        isPlaying = false;
        updatePlayButton();
    });
    
    audio.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        updateSongInfo();
        renderSongList(); // Update active song highlight
    }).catch((error) => {
        console.error('Error playing audio:', error);
        isPlaying = false;
        updatePlayButton();
    });
}

// Play/Pause toggle
function togglePlayPause() {
    if (!currentPlaylist) {
        // If no playlist selected, play first playlist
        openPlaylist(0);
        return;
    }
    
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
    updatePlayButton();
    renderSongList(); // Update active song highlight
}

// Update play button icon
function updatePlayButton() {
    if (isPlaying) {
        playBtn.innerHTML = '<path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>';
    } else {
        playBtn.innerHTML = '<path d="M8 5v14l11-7z"/>';
    }
    playBtn.style.cursor = 'pointer';
}

// Play next song
function playNext() {
    if (!currentPlaylist) return;
    
    if (isShuffle) {
        // Random song
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * currentPlaylist.songs.length);
        } while (newIndex === currentSongIndex && currentPlaylist.songs.length > 1);
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % currentPlaylist.songs.length;
    }
    
    playSong(currentSongIndex);
}

// Play previous song
function playPrevious() {
    if (!currentPlaylist) return;
    // If song is more than 3 seconds in, restart it; otherwise go to previous song
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        updateSeekbar();
    } else {
        currentSongIndex = (currentSongIndex - 1 + currentPlaylist.songs.length) % currentPlaylist.songs.length;
        playSong(currentSongIndex);
    }
}

// Update seekbar
function updateSeekbar() {
    if (duration) {
        const percentage = (currentTime / duration) * 100;
        circle.style.left = percentage + '%';
    }
}

// Update song info
function updateSongInfo() {
    if (!currentPlaylist || !currentPlaylist.songs[currentSongIndex]) {
        songInfo.innerHTML = '<div>Select a playlist to play</div>';
        songTime.innerHTML = '0:00 / 0:00';
        return;
    }
    
    const song = currentPlaylist.songs[currentSongIndex];
    songInfo.innerHTML = `
        <div style="font-weight: bold;">${song.name}</div>
        <div style="font-size: 12px; color: #666;">${song.artist}</div>
    `;
}

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update time display
function updateTimeDisplay() {
    if (currentPlaylist) {
        songTime.innerHTML = `${formatTime(currentTime)} / ${formatTime(duration)}`;
    }
}

// Update shuffle and repeat buttons
function updateShuffleRepeat() {
    shuffleBtn.style.opacity = isShuffle ? '1' : '0.7';
    shuffleBtn.style.color = isShuffle ? 'var(--spotify-green)' : 'white';
    
    if (repeatMode === 0) {
        repeatBtn.style.opacity = '0.7';
        repeatBtn.style.color = 'white';
        repeatBtn.title = 'Repeat off';
    } else if (repeatMode === 1) {
        repeatBtn.style.opacity = '1';
        repeatBtn.style.color = 'var(--spotify-green)';
        repeatBtn.title = 'Repeat all';
    } else {
        repeatBtn.style.opacity = '1';
        repeatBtn.style.color = 'var(--spotify-green)';
        repeatBtn.title = 'Repeat one';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Play/Pause button
    playBtn.addEventListener('click', togglePlayPause);
    
    // Next/Previous buttons
    nextBtn.addEventListener('click', playNext);
    prevBtn.addEventListener('click', playPrevious);
    
    // Seekbar click (fallback if drag doesn't work)
    seekbar.addEventListener('click', (e) => {
        if (!duration || isDragging) return;
        const rect = seekbar.getBoundingClientRect();
        const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        currentTime = percent * duration;
        audio.currentTime = currentTime;
        updateSeekbar();
    });
    
    // Volume slider
    volumeSlider.addEventListener('input', (e) => {
        volume = e.target.value / 100;
        audio.volume = volume;
    });
    
    // Make seekbar draggable
    seekbar.addEventListener('mousedown', (e) => {
        if (!duration) return;
        isDragging = true;
        const rect = seekbar.getBoundingClientRect();
        const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        currentTime = percent * duration;
        audio.currentTime = currentTime;
        updateSeekbar();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (isDragging && duration) {
            const rect = seekbar.getBoundingClientRect();
            const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            currentTime = percent * duration;
            audio.currentTime = currentTime;
            updateSeekbar();
        }
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    // Audio time update
    audio.addEventListener('timeupdate', () => {
        currentTime = audio.currentTime;
        updateSeekbar();
        updateTimeDisplay();
    });
    
    // Hamburger menu
    hamburger.addEventListener('click', () => {
        leftSidebar.style.left = '0';
    });
    
    // Close button
    closeBtn.addEventListener('click', () => {
        leftSidebar.style.left = '-130%';
    });
    
    // Home button
    homeLi.addEventListener('click', () => {
        renderPlaylists();
        searchContainer.style.display = 'none';
        searchInput.value = '';
        pageTitle.textContent = 'Spotify Playlists';
        homeLi.classList.add('active');
        searchLi.classList.remove('active');
        leftSidebar.style.left = '-130%';
    });
    
    // Shuffle button
    shuffleBtn.addEventListener('click', () => {
        isShuffle = !isShuffle;
        updateShuffleRepeat();
    });
    
    // Repeat button
    repeatBtn.addEventListener('click', () => {
        repeatMode = (repeatMode + 1) % 3;
        updateShuffleRepeat();
    });
    
    // Search functionality
    searchLi.addEventListener('click', () => {
        searchContainer.style.display = searchContainer.style.display === 'none' ? 'block' : 'none';
        if (searchContainer.style.display === 'block') {
            searchInput.focus();
            searchLi.classList.add('active');
            homeLi.classList.remove('active');
        } else {
            searchLi.classList.remove('active');
            homeLi.classList.add('active');
            renderPlaylists();
            pageTitle.textContent = 'Spotify Playlists';
        }
    });
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query === '') {
            renderPlaylists();
            pageTitle.textContent = 'Spotify Playlists';
            return;
        }
        
        // Search in playlists
        const filteredPlaylists = playlists.filter(playlist => 
            playlist.title.toLowerCase().includes(query) ||
            playlist.description.toLowerCase().includes(query) ||
            playlist.songs.some(song => 
                song.name.toLowerCase().includes(query) ||
                song.artist.toLowerCase().includes(query)
            )
        );
        
        // Search in songs
        const filteredSongs = allSongs.filter(song =>
            song.name.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.playlistTitle.toLowerCase().includes(query)
        );
        
        if (filteredSongs.length > 0 && query.length > 2) {
            // Show songs as cards
            cardContainer.innerHTML = '';
            filteredSongs.slice(0, 20).forEach((song, index) => {
                const card = document.createElement('div');
                card.className = 'card';
                const coverStyle = `
                    width: 100%;
                    aspect-ratio: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 80px;
                    border-radius: 8px;
                    overflow: hidden;
                    margin-bottom: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                `;
                card.innerHTML = `
                    <div style="${coverStyle}">${song.cover || '🎵'}</div>
                    <h3>${song.name}</h3>
                    <p>${song.artist} • ${song.playlistTitle}</p>
                    <div class="play">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                `;
                card.addEventListener('click', () => {
                    const playlistIndex = playlists.findIndex(p => p.title === song.playlistTitle);
                    if (playlistIndex !== -1) {
                        openPlaylist(playlistIndex);
                        const songIndex = playlists[playlistIndex].songs.findIndex(s => s.name === song.name);
                        if (songIndex !== -1) {
                            setTimeout(() => playSong(songIndex), 100);
                        }
                    }
                });
                cardContainer.appendChild(card);
            });
            pageTitle.textContent = `Search results for "${query}"`;
        } else {
            renderPlaylists(filteredPlaylists);
            pageTitle.textContent = filteredPlaylists.length > 0 
                ? `Found ${filteredPlaylists.length} playlist(s)` 
                : 'No results found';
        }
    });
    
    // Sign up / Log in buttons
    document.querySelector('.signupbtn').addEventListener('click', () => {
        alert('Sign up functionality coming soon!');
    });
    
    document.querySelector('.loginbtn').addEventListener('click', () => {
        alert('Log in functionality coming soon!');
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            togglePlayPause();
        } else if (e.code === 'ArrowRight' && e.ctrlKey) {
            e.preventDefault();
            playNext();
        } else if (e.code === 'ArrowLeft' && e.ctrlKey) {
            e.preventDefault();
            playPrevious();
        }
    });
}

// Initialize on load
init();
