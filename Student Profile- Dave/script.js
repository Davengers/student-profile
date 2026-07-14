/* =========================================================
   SCREEN NAVIGATION: Get Started -> Dashboard -> Log Out
========================================================= */
const getStartedScreen = document.getElementById('getStartedScreen');
const dashboardScreen = document.getElementById('dashboardScreen');
const getStartedBtn = document.getElementById('getStartedBtn');
const logoutBtn = document.getElementById('logoutBtn');

getStartedBtn.addEventListener('click', () => {
    getStartedScreen.classList.remove('active-screen');
    dashboardScreen.classList.add('active-screen');
});

logoutBtn.addEventListener('click', () => {
    const confirmLogout = confirm('Are you sure you want to log out?');
    if (!confirmLogout) return;
    dashboardScreen.classList.remove('active-screen');
    getStartedScreen.classList.add('active-screen');
});

/* =========================================================
   SIDEBAR NAVIGATION: switch between panels (no page scroll)
========================================================= */
const navItems = document.querySelectorAll('.nav-item');
const panels = document.querySelectorAll('.panel');
const panelTitle = document.getElementById('panelTitle');

const panelLabels = {
    home: 'Home',
    about: 'About Me',
    education: 'Educational Background',
    skills: 'Skills',
    projects: 'Projects',
    certificates: 'Certificates & Achievements',
    gallery: 'Gallery',
    resume: 'Resume / CV',
    contact: 'Contact Me'
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.dataset.panel;

        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        panels.forEach(p => p.classList.remove('active'));
        document.getElementById(`panel-${target}`).classList.add('active');

        panelTitle.textContent = panelLabels[target] || target;

        // reset internal scroll position when switching panels
        document.querySelector('.panel-viewport').scrollTop = 0;
    });
});

/* =========================================================
   PROFILE PHOTO UPLOAD (sidebar avatar + ID card + placeholders)
========================================================= */
const avatarInput = document.getElementById('avatarInput');
const avatarImg = document.getElementById('avatarImg');
const avatarPlaceholder = document.getElementById('avatarPlaceholder');
const idCardPhoto = document.getElementById('idCardPhoto');
const idCardPlaceholder = document.getElementById('idCardPlaceholder');

avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        const dataUrl = event.target.result;

        // Update sidebar avatar
        avatarImg.src = dataUrl;
        avatarImg.classList.remove('hidden');
        avatarPlaceholder.classList.add('hidden');

        // Mirror photo onto the Home panel ID card
        idCardPhoto.src = dataUrl;
        idCardPhoto.classList.remove('hidden');
        idCardPlaceholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
});

/* =========================================================
   LIVE ABOUT ME -> SIDEBAR + ID CARD SYNC
========================================================= */
const inputFullName = document.getElementById('inputFullName');
const inputCourse = document.getElementById('inputCourse');
const inputMotto = document.getElementById('inputMotto');

const sidebarName = document.getElementById('sidebarName');
const sidebarCourse = document.getElementById('sidebarCourse');
const idCardName = document.getElementById('idCardName');
const idCardCourse = document.getElementById('idCardCourse');
const idCardMotto = document.getElementById('idCardMotto');

inputFullName.addEventListener('input', () => {
    const value = inputFullName.value.trim() || 'Your Name';
    sidebarName.textContent = value;
    idCardName.textContent = value;
});

inputCourse.addEventListener('input', () => {
    const value = inputCourse.value.trim() || 'Course · Year Level';
    sidebarCourse.textContent = value;
    idCardCourse.textContent = value;
});

inputMotto.addEventListener('input', () => {
    const value = inputMotto.value.trim() || '"Your personal motto goes here."';
    idCardMotto.textContent = `"${value.replace(/"/g, '')}"`;
});

/* =========================================================
   PROJECT SCREENSHOT UPLOAD (click thumbnail to upload)
========================================================= */
document.querySelectorAll('.project-thumb').forEach(thumb => {
    const input = thumb.querySelector('.thumb-input');
    const img = thumb.querySelector('img');
    const hint = thumb.querySelector('.upload-hint');

    thumb.addEventListener('click', () => input.click());

    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            img.src = event.target.result;
            img.classList.remove('hidden');
            hint.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    });
});

/* =========================================================
   GALLERY MULTI-PHOTO UPLOAD
========================================================= */
const galleryInput = document.getElementById('galleryInput');
const galleryGrid = document.getElementById('galleryGrid');

function renderGalleryEmptyState() {
    if (galleryGrid.children.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'gallery-empty';
        empty.id = 'galleryEmptyMsg';
        empty.textContent = 'No photos yet — click "Add Photos" to upload.';
        galleryGrid.appendChild(empty);
    }
}
renderGalleryEmptyState();

galleryInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const emptyMsg = document.getElementById('galleryEmptyMsg');
    if (emptyMsg) emptyMsg.remove();

    files.forEach(file => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            img.src = event.target.result;
            img.alt = 'Uploaded photo';
            galleryGrid.appendChild(img);
        };
        reader.readAsDataURL(file);
    });

    galleryInput.value = ''; // allow re-uploading the same file if needed
});

/* =========================================================
   RESUME UPLOAD (PDF)
========================================================= */
const resumeInput = document.getElementById('resumeInput');
const resumeFilename = document.getElementById('resumeFilename');

resumeInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
        alert('Please upload a PDF file.');
        return;
    }

    resumeFilename.textContent = `Uploaded: ${file.name}`;
});

/* =========================================================
   CONTACT FORM SAVE (demo confirmation, no backend)
========================================================= */
const saveContactBtn = document.getElementById('saveContactBtn');
const contactSaveStatus = document.getElementById('contactSaveStatus');

saveContactBtn.addEventListener('click', () => {
    contactSaveStatus.textContent = 'Contact info saved.';
    setTimeout(() => { contactSaveStatus.textContent = ''; }, 2500);
});