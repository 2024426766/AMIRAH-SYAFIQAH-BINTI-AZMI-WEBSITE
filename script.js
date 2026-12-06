
/* =========================================
   PERSONAL INFORMATION - CLICK TO REVEAL
========================================= */

function toggleBiodata(sectionId, button) {

    const content = document.getElementById(sectionId);

    if (!content) return;

    const isOpen = !content.hidden;

    content.hidden = isOpen;

    if (button) {
        button.classList.toggle("active", !isOpen);
        button.setAttribute("aria-expanded", String(!isOpen));
    }
}


/* =========================================
   MUSIC BOOK - PAGE TURNING
========================================= */

const musicGenres = [

    {
        title: "Dangdut",
        description: "Music with catchy rhythms that I enjoy listening to.",
        spotify: "https://open.spotify.com/embed/track/5OXzX613ltQAda0G1ldlix"
    },

    {
        title: "K-Pop",
        description: "Energetic songs with interesting beats and performances.",
        spotify: "https://open.spotify.com/embed/artist/68KmkJeZGfwe1OUaivBa2L"
    },

    {
        title: "Jiwang",
        description: "Emotional songs that are nice to listen to.",
        spotify: "https://open.spotify.com/embed/playlist/5SCV2fwLywnBOC2GHY7fcG"
    },

    {
        title: "Rock",
        description: "Powerful sounds and energetic music.",
        spotify: "https://open.spotify.com/embed/playlist/5H5hua1oNOFBb1G6jZCxyy"
    }

];

let currentMusicPage = 0;


function openMusicBook() {

    const book = document.getElementById("musicBook");

    if (!book) return;

    book.classList.add("open");

    showMusicPage();

}


function closeMusicBook() {

    const book = document.getElementById("musicBook");

    if (!book) return;

    book.classList.remove("open");

}


function showMusicPage() {

    const genre = musicGenres[currentMusicPage];

    const pageNumber = document.getElementById("pageNumber");
    const genreTitle = document.getElementById("genreTitle");
    const genreDescription = document.getElementById("genreDescription");
    const spotifyPlayer = document.getElementById("spotifyPlayer");

    if (!pageNumber || !genreTitle ||
        !genreDescription || !spotifyPlayer) return;

    pageNumber.textContent = "PAGE 0" + (currentMusicPage + 1);

    genreTitle.textContent = genre.title;

    genreDescription.textContent = genre.description;

    spotifyPlayer.innerHTML = `
        <iframe
            src="${genre.spotify}"
            title="${genre.title} Spotify player"
            width="100%"
            height="230"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy">
        </iframe>
    `;

}


function nextMusicPage() {

    if (currentMusicPage < musicGenres.length - 1) {

        currentMusicPage++;

        showMusicPage();

    }

}


function previousMusicPage() {

    if (currentMusicPage > 0) {

        currentMusicPage--;

        showMusicPage();

    }

}


/* =========================================
   MOVIE - CLICK TO REVEAL
========================================= */

function toggleMovies() {

    const movieContent = document.getElementById("movieContent");

    if (!movieContent) return;

    movieContent.classList.toggle("show");

}


/* =========================================
   FAMILY PAGE - OPEN AND CLOSE FAMILY BOOK
========================================= */

function toggleFamilyAlbum(forceOpen) {

    const gallery = document.getElementById("familyPhotoGallery");

    const cover = document.getElementById("familyBookCover");

    if (!gallery || !cover) {

        console.error("Family book or gallery ID not found.");

        return;

    }

    const shouldOpen =
        typeof forceOpen === "boolean"
        ? forceOpen
        : gallery.hidden;

    gallery.hidden = !shouldOpen;

    cover.hidden = shouldOpen;

    cover.setAttribute("aria-expanded", String(shouldOpen));

    if (shouldOpen) {

        gallery.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        cover.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        cover.focus({ preventScroll: true });

    }

}


/* =========================================
   FAMILY PAGE - PHOTO ALBUM DATA
========================================= */

const familyAlbumData = {

    family: [

        {
            title: "My Father",
            image: "images/father.jpg",
            chapter: "MY FAMILY · 01",
            description: "A special person in my family."
        },

        {
            title: "My Mother",
            image: "images/mother.jpg",
            chapter: "MY FAMILY · 02",
            description: "A special person in my family."
        },

        {
            title: "My Older Sister",
            image: "images/sister.jpg",
            chapter: "MY FAMILY · 03",
            description: "My older sister and an important part of my family."
        },

        {
            title: "Amirah Syafiqah",
            image: "images/mira.jpg",
            chapter: "MY FAMILY · 04",
            description: "The second child in the family."
        }

    ],


    pets: [

        {
            title: "Munmu",
            image: "images/munmu.jpg",
            chapter: "MY LITTLE COMPANIONS · 01",
            description: "One of my four beloved cats."
        },

        {
            title: "Ipin",
            image: "images/ipin.jpg",
            chapter: "MY LITTLE COMPANIONS · 02",
            description: "One of my four beloved cats."
        },

        {
            title: "Cekcek",
            image: "images/cekcek.jpg",
            chapter: "MY LITTLE COMPANIONS · 03",
            description: "One of my four beloved cats."
        },

        {
            title: "Ainun",
            image: "images/ainun.jpg",
            chapter: "MY LITTLE COMPANIONS · 04",
            description: "One of my four beloved cats."
        }

    ],


    activities: [

        {
            title: "Going Out Together",
            image: "images/family.jpg",
            chapter: "OUR FAMILY MOMENTS · 01",
            description: "We enjoy going out together every week. It gives us time to relax, explore different places and create happy memories as a family."
        },

        {
            title: "Family Gotong-Royong",
            image: "images/family.jpg",
            chapter: "OUR FAMILY MOMENTS · 02",
            description: "We spend time cleaning and organising our home together. Everyone helps with different tasks to keep our house comfortable."
        }

    ],


    trip: [

        {
            title: "Tea Plantation",
            image: "images/cameron1.jpg",
            chapter: "CAMERON HIGHLANDS · 01",
            description: "Enjoying the beautiful green tea plantation and cool weather."
        },

        {
            title: "Sheep and Alpaca Farm",
            image: "images/cameron2.jpg",
            chapter: "CAMERON HIGHLANDS · 02",
            description: "Visiting the farm and seeing the sheep and alpacas."
        },

        {
            title: "Cameron Centrum Night Market",
            image: "images/cameron3.jpg",
            chapter: "CAMERON HIGHLANDS · 03",
            description: "Exploring the night market and trying different foods and desserts."
        },

        {
            title: "Family Memories",
            image: "images/cameron4.jpg",
            chapter: "CAMERON HIGHLANDS · 04",
            description: "Capturing beautiful moments during our family vacation."
        }

    ]

};


/* =========================================
   FAMILY ALBUM VARIABLES
========================================= */

let familyCurrentAlbum = [];

let familyCurrentIndex = 0;

let familyPreviousFocus = null;

let familyPreviousOverflow = "";


/* =========================================
   OPEN PHOTO ALBUM
========================================= */

function openAlbum(albumName, index = 0) {

    const modal = document.getElementById("albumModal");

    if (!modal) {

        console.error("albumModal not found.");

        return;

    }

    const selectedAlbum = familyAlbumData[albumName];

    if (!selectedAlbum || !selectedAlbum[index]) return;

    familyCurrentAlbum = selectedAlbum;

    familyCurrentIndex = index;

    familyPreviousFocus = document.activeElement;

    familyPreviousOverflow = document.body.style.overflow;

    modal.classList.toggle(
        "portrait-modal",
        albumName === "family"
    );

    if (!showAlbumItem()) return;

    modal.classList.add("show");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const closeButton = modal.querySelector(".modal-close");

    if (closeButton) closeButton.focus();

}


/* =========================================
   DISPLAY PHOTO AND DESCRIPTION
========================================= */

function showAlbumItem() {

    const item = familyCurrentAlbum[familyCurrentIndex];

    if (!item) return false;

    const image = document.getElementById("albumImage");

    const title = document.getElementById("albumTitle");

    const chapter = document.getElementById("albumChapter");

    const description = document.getElementById("albumDescription");

    const counter = document.getElementById("albumCounter");

    const previous = document.getElementById("previousButton");

    const next = document.getElementById("nextButton");

    if (!image || !title || !chapter ||
        !description || !counter || !previous || !next) {

        console.error("Album popup elements are missing.");

        return false;

    }

    image.src = item.image;

    image.alt = item.title;

    title.textContent = item.title;

    chapter.textContent = item.chapter;

    description.textContent = item.description;

    counter.textContent =
        (familyCurrentIndex + 1) + " / " + familyCurrentAlbum.length;

    previous.disabled = familyCurrentIndex === 0;

    next.disabled =
        familyCurrentIndex === familyCurrentAlbum.length - 1;

    return true;

}


/* =========================================
   NEXT AND PREVIOUS PHOTO
========================================= */

function changeAlbum(direction) {

    const newIndex = familyCurrentIndex + direction;

    if (newIndex < 0 ||
        newIndex >= familyCurrentAlbum.length) return;

    familyCurrentIndex = newIndex;

    showAlbumItem();

}


/* =========================================
   CLOSE PHOTO ALBUM
========================================= */

function closeAlbum() {

    const modal = document.getElementById("albumModal");

    if (!modal || !modal.classList.contains("show")) return;

    modal.classList.remove("show");

    modal.classList.remove("portrait-modal");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = familyPreviousOverflow;

    if (familyPreviousFocus) {

        familyPreviousFocus.focus({
            preventScroll: true
        });

    }

}


/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function (event) {

    const modal = document.getElementById("albumModal");

    if (!modal || !modal.classList.contains("show")) return;

    if (event.key === "Escape") {

        closeAlbum();

    }

    if (event.key === "ArrowRight") {

        event.preventDefault();

        changeAlbum(1);

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        changeAlbum(-1);

    }

    if (event.key === "Tab") {

        const buttons = modal.querySelectorAll(
            "button:not([disabled])"
        );

        const first = buttons[0];

        const last = buttons[buttons.length - 1];

        if (!first || !last) return;

        if (event.shiftKey &&
            document.activeElement === first) {

            event.preventDefault();

            last.focus();

        } else if (!event.shiftKey &&
            document.activeElement === last) {

            event.preventDefault();

            first.focus();

        }

    }

});


/* =========================================
   MOBILE SWIPE
========================================= */

let familyTouchX = 0;

let familyTouchY = 0;

document.addEventListener("touchstart", function (event) {

    const modal = document.getElementById("albumModal");

    if (!modal || !modal.classList.contains("show")) return;

    if (!event.target.closest(".modal-image-wrap")) return;

    familyTouchX = event.changedTouches[0].screenX;

    familyTouchY = event.changedTouches[0].screenY;

}, { passive: true });


document.addEventListener("touchend", function (event) {

    const modal = document.getElementById("albumModal");

    if (!modal || !modal.classList.contains("show")) return;

    if (!event.target.closest(".modal-image-wrap")) return;

    const distanceX =
        familyTouchX - event.changedTouches[0].screenX;

    const distanceY =
        familyTouchY - event.changedTouches[0].screenY;

    if (Math.abs(distanceX) <= Math.abs(distanceY)) return;

    if (distanceX > 60) {

        changeAlbum(1);

    } else if (distanceX < -60) {

        changeAlbum(-1);

    }

}, { passive: true });


/* =========================================
   JAVASCRIPT CONNECTION CHECK
========================================= */

console.log("Website JavaScript loaded successfully.");


/* =========================================
   END OF SCRIPT.JS
========================================= */
/* =================================
   DIGITAL CLOCK
================================= */

function updateDigitalClock() {

    const clock = document.getElementById("digital-clock");
    const date = document.getElementById("digital-date");

    if (!clock || !date) {
        return;
    }

    const now = new Date();

    const currentTime = now.toLocaleTimeString("en-US", {

        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kuala_Lumpur"

    });

    const currentDate = now.toLocaleDateString("en-GB", {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kuala_Lumpur"

    });

    clock.textContent = currentTime;
    date.textContent = currentDate;

}

updateDigitalClock();

setInterval(updateDigitalClock, 1000);
