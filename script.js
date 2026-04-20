function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) { requestAnimationFrame(animation); }
    }

    function ease(t, b, c, d) {
        t /= d; t--; return c * (t * t * t + 1) + b;
    }

    requestAnimationFrame(animation);
}

// Database Film
const movies = [
    { id: 'uyZhi470-PI', title: 'Anime Movie', category: 'Anime', year: '2023', rating: '7.8', synopsis: 'Sebuah petualangan animasi epik yang menceritakan perjalanan luar biasa karakter utama melintasi dunia fantasi.' },
    { id: 'Tz47jQTM7Xw', title: 'NAGASAKI 1945', category: 'Anime', year: '1945', rating: '8.9', synopsis: 'Kisah pilu dan mengharukan tentang perjuangan hidup dan harapan di tengah kehancuran kota Nagasaki pada tahun 1945.' },
    { id: '02wg_XAUsX8', title: 'The Secret World', category: 'Anime', year: '2020', rating: '7.2', synopsis: 'Kisah Arrietty, seorang gadis mungil yang hidup diam-diam di bawah lantai rumah manusia, dan persahabatannya dengan manusia.' },
    
    { id: 'RXkzaoi1OeY', title: 'Pamali: Tumbal', category: 'Horor Comedy', year: '2022', rating: '8.5', synopsis: 'Sekelompok pemuda melanggar pantangan adat setempat dan harus menghadapi teror mistis yang dibalut dengan unsur komedi gelap.' },
    { id: 'xm8jzFCmxvc', title: 'Kereta Api Berdarah', category: 'Horor Comedy', year: '2024', rating: '7.5', synopsis: 'Perjalanan kereta yang seharusnya tenang berubah menjadi kekacauan penuh darah dan tawa ketika teror hantu menyerang gerbong penumpang.' },
    { id: '6q75cs5AHuE', title: 'Pesugihan Sate Gagak', category: 'Horor Comedy', year: '2023', rating: '6.8', synopsis: 'Seorang pedagang sate mencoba pesugihan untuk melariskan dagangannya, namun syarat gaib yang harus dipenuhi malah berujung pada komedi.' },
    
    { id: 'pDvD8g1sYBo', title: 'Rumput Tetangga', category: 'Romance', year: '2019', rating: '7.4', synopsis: 'Kisah cinta rumit ketika seorang wanita menyadari bahwa kehidupan tetangganya terlihat jauh lebih sempurna dari rumah tangganya.' },
    { id: 'FBcwlT9b1Ac', title: '172 Days', category: 'Romance', year: '2023', rating: '8.6', synopsis: 'Kisah cinta mengharukan yang diangkat dari kisah nyata, menceritakan kebersamaan singkat namun penuh makna selama 172 hari.' },
    { id: 'eivLDdlbNO0', title: 'Surga Tak Dirindukan', category: 'Romance', year: '2015', rating: '8.0', synopsis: 'Kehidupan pernikahan bahagia harus diuji ketika sang suami memutuskan untuk menolong seorang wanita dengan menikahinya secara diam-diam.' },

    { id: 'cs5oMAANMno', title: 'Masha and the Bear', category: 'Kartun', year: '2009', rating: '7.5', synopsis: 'Petualangan seorang gadis kecil yang energik bernama Masha dan teman beruangnya yang penyabar di hutan.' },
    { id: 'PHwmKYtqkDw', title: 'Doraemon', category: 'Kartun', year: '2005', rating: '8.0', synopsis: 'Kucing robot dari abad ke-22 yang datang ke masa lalu dengan kantong ajaibnya untuk membantu Nobita.' },
    { id: '4gLFlQUOHJw', title: 'Larva', category: 'Kartun', year: '2011', rating: '7.3', synopsis: 'Kehidupan komedi dua larva, Merah dan Kuning, yang bertahan hidup dari berbagai kejadian lucu di selokan.' },
    { id: 'w_2u013GMCY', title: 'Shaun the Sheep', category: 'Kartun', year: '2007', rating: '8.2', synopsis: 'Petualangan Shaun, domba pintar yang selalu membawa kawanannya ke dalam situasi konyol dan mengocok perut di peternakan.' }
];

const movieCarousel = document.getElementById('movie-carousel');
const mainPlayer = document.getElementById('main-player');
const mainTitle = document.getElementById('main-title');

let selectedIndex = -1; 
let currentFilteredMovies = []; 
let activeCategory = 'Semua';

// DATABASE LOCAL STORAGE
let savedMoviesList = JSON.parse(localStorage.getItem('magixSaved')) || [];
let favoriteMoviesList = JSON.parse(localStorage.getItem('magixFavorites')) || [];

let currentModalType = ''; 

function displayMovies(filterCategory) {
    movieCarousel.innerHTML = ''; 
    
    currentFilteredMovies = filterCategory === 'Semua' 
        ? movies 
        : movies.filter(m => m.category === filterCategory);

    selectedIndex = -1; 
    document.getElementById('synopsis-section').style.opacity = '0'; 

    currentFilteredMovies.forEach((movie, index) => {
        const thumbnailUrl = `https://img.youtube.com/vi/${movie.id}/mqdefault.jpg`;
        
        // Cek status penyimpanan dan favorit
        const isSaved = savedMoviesList.includes(movie.id);
        const isFavorite = favoriteMoviesList.includes(movie.id);
        
        const saveClass = isSaved ? 'active' : '';
        const favClass = isFavorite ? 'active' : '';
        
        // Ikon Aesthetic: ✚ untuk belum simpan, ✔ jika sudah. ♡ belum favorit, ❤ sudah
        const saveIcon = isSaved ? '✔' : '➕'; 
        const favIcon = isFavorite ? '❤' : '♡'; 

        const card = document.createElement('div');
        card.className = 'movie-card';
        
        card.onclick = () => {
            updateSelection(index);
            playMovie(movie.id, movie.title);
        };
        
        // DOM Render: Tombol ditaruh di dalam .details-footer bersampingan dengan rating
        card.innerHTML = `
            <img src="${thumbnailUrl}" alt="${movie.title}">
            <div class="details">
                <h3>${movie.title}</h3>
                <div class="details-footer">
                    <p>${movie.year} <span style="color: #f5c518; margin-left: 5px; font-weight: bold;">★ ${movie.rating}</span></p>
                    <div class="action-group">
                        <div class="aesthetic-btn save-btn ${saveClass}" onclick="toggleAction('${movie.id}', 'save', event)" title="Simpan">${saveIcon}</div>
                        <div class="aesthetic-btn fav-btn ${favClass}" onclick="toggleAction('${movie.id}', 'favorite', event)" title="Favorit">${favIcon}</div>
                    </div>
                </div>
            </div>
        `;
        
        movieCarousel.appendChild(card);
    });

    const btnLeft = document.querySelector('.scroll-btn.left');
    const btnRight = document.querySelector('.scroll-btn.right');
    const synopsisSection = document.getElementById('synopsis-section');

    if (filterCategory === 'Semua') {
        movieCarousel.classList.add('three-rows');
        btnLeft.style.display = 'none';
        btnRight.style.display = 'none';
        movieCarousel.style.justifyContent = 'flex-start';
        synopsisSection.style.display = 'none'; 
    } else {
        movieCarousel.classList.remove('three-rows');
        btnLeft.style.display = 'flex';
        btnRight.style.display = 'flex';
        synopsisSection.style.display = 'flex'; 

        if (currentFilteredMovies.length <= 3) {
            movieCarousel.style.justifyContent = 'center';
        } else {
            movieCarousel.style.justifyContent = 'flex-start';
        }
    }

    movieCarousel.scrollLeft = 0;
    
    if (currentFilteredMovies.length > 0 && filterCategory !== 'Semua') {
        updateSelection(0);
    }
}

// FUNGSI LOGIKA KLIK TOMBOL SIMPAN / FAVORIT
function toggleAction(movieId, type, event) {
    event.stopPropagation(); 
    
    const btn = event.target;
    const isSaveType = type === 'save';
    
    let list = isSaveType ? savedMoviesList : favoriteMoviesList;
    let storageKey = isSaveType ? 'magixSaved' : 'magixFavorites';
    
    const index = list.indexOf(movieId);
    
    if (index > -1) {
        list.splice(index, 1);
        btn.classList.remove('active');
        if (isSaveType) btn.innerText = '➕'; 
        else btn.innerText = '♡';
    } else {
        list.push(movieId);
        btn.classList.add('active');
        if (isSaveType) btn.innerText = '✔'; 
        else btn.innerText = '❤';
    }
    
    localStorage.setItem(storageKey, JSON.stringify(list));
    
    if (document.getElementById('list-modal').style.display === 'flex' && currentModalType === type) {
        renderModalContent();
    }
}

// AKSI KHUSUS UNTUK TOMBOL "MY LIST" DI HERO SECTION ATAS
function toggleHeroAction(movieId, type, btnElement) {
    const index = savedMoviesList.indexOf(movieId);
    if (index > -1) {
        savedMoviesList.splice(index, 1);
        btnElement.innerText = '+ MY LIST';
        btnElement.style.backgroundColor = 'rgba(109, 109, 110, 0.7)';
    } else {
        savedMoviesList.push(movieId);
        btnElement.innerText = '✔ SAVED';
        btnElement.style.backgroundColor = '#4CAF50';
    }
    localStorage.setItem('magixSaved', JSON.stringify(savedMoviesList));
    displayMovies(activeCategory); 
}

// FUNGSI MEMBUKA MODAL LIST TERTENTU
function openListModal(type) {
    currentModalType = type;
    const titleSpan = document.getElementById('modal-title-type');
    
    if (type === 'save') {
        titleSpan.innerText = 'TERSIMPAN';
    } else {
        titleSpan.innerText = 'FAVORIT';
    }

    document.getElementById('list-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; 
    
    renderModalContent();
}

// FUNGSI MENUTUP MODAL
function closeListModal() {
    document.getElementById('list-modal').style.display = 'none';
    document.body.style.overflow = 'auto'; 
    displayMovies(activeCategory); 
}

// MENGGAMBAR KARTU FILM DI DALAM MODAL
function renderModalContent() {
    const container = document.getElementById('list-grid');
    container.innerHTML = '';
    
    const activeList = currentModalType === 'save' ? savedMoviesList : favoriteMoviesList;
    const activeMovies = movies.filter(m => activeList.includes(m.id));

    if (activeMovies.length === 0) {
        const message = currentModalType === 'save' 
            ? 'Belum ada film yang masuk daftar tontonan. Klik tombol (➕) untuk menyimpan.' 
            : 'Belum ada film yang disukai. Klik tombol (♡) untuk menambahkan ke favorit.';
        
        container.innerHTML = `<div class="empty-msg">${message}</div>`;
        return;
    }

    activeMovies.forEach((movie) => {
        const thumbnailUrl = `https://img.youtube.com/vi/${movie.id}/mqdefault.jpg`;
        
        const isSaved = savedMoviesList.includes(movie.id);
        const isFavorite = favoriteMoviesList.includes(movie.id);
        
        const saveClass = isSaved ? 'active' : '';
        const favClass = isFavorite ? 'active' : '';
        
        const saveIcon = isSaved ? '✔' : '➕';
        const favIcon = isFavorite ? '❤' : '♡';

        const card = document.createElement('div');
        card.className = 'movie-card';
        
        card.onclick = () => {
            closeListModal(); 
            playMovie(movie.id, movie.title); 
        };
        
        card.innerHTML = `
            <img src="${thumbnailUrl}" alt="${movie.title}">
            <div class="details">
                <h3>${movie.title}</h3>
                <div class="details-footer">
                    <p>${movie.year} <span style="color: #f5c518; margin-left: 5px; font-weight: bold;">★ ${movie.rating}</span></p>
                    <div class="action-group">
                        <div class="aesthetic-btn save-btn ${saveClass}" onclick="toggleAction('${movie.id}', 'save', event)" title="Simpan">${saveIcon}</div>
                        <div class="aesthetic-btn fav-btn ${favClass}" onclick="toggleAction('${movie.id}', 'favorite', event)" title="Favorit">${favIcon}</div>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function updateSelection(index) {
    const cards = document.querySelectorAll('.carousel-wrapper .movie-card');
    
    cards.forEach(c => c.classList.remove('selected'));
    
    if (cards[index]) {
        cards[index].classList.add('selected');
        
        const containerWidth = movieCarousel.clientWidth;
        const cardOffsetLeft = cards[index].offsetLeft;
        const cardWidth = cards[index].clientWidth;

        const scrollPos = cardOffsetLeft - (containerWidth / 2) + (cardWidth / 2);
        movieCarousel.scroll({ left: scrollPos, behavior: 'smooth' });
        
        selectedIndex = index;

        const selectedMovie = currentFilteredMovies[index];
        document.getElementById('synopsis-img').src = `https://img.youtube.com/vi/${selectedMovie.id}/hqdefault.jpg`; 
        document.getElementById('synopsis-title-display').innerText = selectedMovie.title;
        
        document.getElementById('synopsis-rating').innerText = `★ ${selectedMovie.rating}`;
        document.getElementById('synopsis-year').innerText = `Film rilis tahun ${selectedMovie.year}`;
        
        document.getElementById('synopsis-desc').innerText = selectedMovie.synopsis;

        document.getElementById('btn-go-movie').onclick = () => {
            playMovie(selectedMovie.id, selectedMovie.title);
        };

        document.getElementById('synopsis-section').style.opacity = '1';
    }
}

function playMovie(videoId, title) {
    mainPlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    if (title) mainTitle.innerText = title;
    
    const playerContainer = document.getElementById('player-container');
    playerContainer.style.display = 'block';
    
    if (playerContainer.requestFullscreen) {
        playerContainer.requestFullscreen();
    } else if (playerContainer.webkitRequestFullscreen) { /* Safari */
        playerContainer.webkitRequestFullscreen();
    } else if (playerContainer.msRequestFullscreen) { /* IE11 */
        playerContainer.msRequestFullscreen();
    }

    smoothScrollTo(0, 1000);
}

function closePlayer() {
    if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
    
    document.getElementById('player-container').style.display = 'none';
    document.getElementById('main-player').src = ''; 
}

function filterMovies(category) {
    activeCategory = category;
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        if(btn.innerText.toLowerCase() === category.toLowerCase()) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    displayMovies(category);
    
    const categorySection = document.querySelector('.categories');
    
    smoothScrollTo(categorySection.offsetTop - 100, 1000);
}

/* --- FUNGSI SCROLL YANG DIPERBARUI AGAR TIDAK LOOP KE 'SEMUA' --- */
function scrollCarousel(direction) {
    const cards = document.querySelectorAll('.carousel-wrapper .movie-card');
    if (cards.length === 0) return;

    if (selectedIndex === -1) {
        selectedIndex = direction > 0 ? 0 : cards.length - 1;
    }

    let nextIndex = selectedIndex + direction;
    const categoriesList = ['Semua', 'Anime', 'Horor Comedy', 'Romance', 'Kartun'];
    let currentCatIndex = categoriesList.findIndex(c => c.toLowerCase() === activeCategory.toLowerCase());

    if (nextIndex >= cards.length) {
        // Jika masih ada kategori selanjutnya, pindah ke kategori berikutnya
        if (currentCatIndex + 1 < categoriesList.length) {
            filterMovies(categoriesList[currentCatIndex + 1]);
        } else {
            // Jika sudah di kategori TERAKHIR (Kartun), KEMBALI KE FILM PERTAMA di kategori yang SAMA
            selectedIndex = 0;
            updateSelection(selectedIndex);
            
            const categorySection = document.querySelector('.categories');
            smoothScrollTo(categorySection.offsetTop - 100, 1000);
        }
    } else if (nextIndex < 0) {
        // Jika masih ada kategori sebelumnya, pindah ke kategori sebelumnya
        if (currentCatIndex - 1 >= 0) {
            let prevCatIndex = currentCatIndex - 1;
            filterMovies(categoriesList[prevCatIndex]);
            
            if (categoriesList[prevCatIndex] !== 'Semua') {
                const newCards = document.querySelectorAll('.carousel-wrapper .movie-card');
                if (newCards.length > 0) {
                    updateSelection(newCards.length - 1);
                }
            }
        } else {
            // Jika sudah di kategori PERTAMA (Semua), KEMBALI KE FILM TERAKHIR di kategori yang SAMA
            selectedIndex = cards.length - 1;
            updateSelection(selectedIndex);
            
            const categorySection = document.querySelector('.categories');
            smoothScrollTo(categorySection.offsetTop - 100, 1000);
        }
    } else {
        selectedIndex = nextIndex;
        updateSelection(selectedIndex);
        
        const categorySection = document.querySelector('.categories');
        smoothScrollTo(categorySection.offsetTop - 100, 1000);
    }
}

window.onload = function() {
    if (savedMoviesList.includes('RXkzaoi1OeY')) {
        const heroBtn = document.querySelector('.btn-mylist');
        heroBtn.innerText = '✔ SAVED';
        heroBtn.style.backgroundColor = '#4CAF50';
    }
};

displayMovies('Semua');