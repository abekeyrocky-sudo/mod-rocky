// ==========================================
// UI Logic: Dark Mode & Sidebar for Details Page
// ==========================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

if(localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if(body.classList.contains('dark-mode')){
        themeToggle.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

const openMenuBtn = document.getElementById('openMenu');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebarMenu');
const sidebarOverlay = document.getElementById('sidebarOverlay');

openMenuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
});

function closeMenu() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}
closeSidebarBtn.addEventListener('click', closeMenu);
sidebarOverlay.addEventListener('click', closeMenu);
// ==========================================

// ১. URL থেকে App ID নেওয়া (যেমন: details.html?id=capcut_id123)
const urlParams = new URLSearchParams(window.location.search);
const appId = urlParams.get('id');

// ডাউনলোড লিংকের ভেরিয়েবল
let finalDownloadLink = ""; 

if (appId) {
    // ২. ফায়ারবেস থেকে ওই নির্দিষ্ট আইডির ডাটা আনা
    db.collection("apps").doc(appId).get().then((doc) => {
        if (doc.exists) {
            const app = doc.data();

            // ৩. HTML এর ভেতর ডাটা বসিয়ে দেওয়া
            document.getElementById('breadcrumb').innerText = `Home / ${app.category.toUpperCase()} / ${app.name}`;
            document.getElementById('detailTitle').innerText = `${app.name} Latest Version 2024 Android`;
            document.getElementById('detailIcon').src = app.icon;
            document.getElementById('detailVersion').innerText = app.version;
            
            // আসল ডাউনলোড লিংকটি ভেরিয়েবলে সেভ করে রাখা
            finalDownloadLink = app.download_link; 

        } else {
            alert("App not found!");
            window.location.href = "index.html"; // না পেলে হোমপেজে পাঠিয়ে দেবে
        }
    }).catch((error) => {
        console.log("Error getting document:", error);
    });
} else {
    // আইডি না থাকলে হোমপেজে পাঠিয়ে দেবে
    window.location.href = "index.html";
}


// ৪. ★ DOWNLOAD বাটনে ক্লিক করলে কী হবে? (No Ads) ★
document.getElementById('mainDownloadBtn').addEventListener('click', function() {
    
    // কোনো অ্যাড নেই, সরাসরি আসল ডাউনলোড লিংকে চলে যাবে
    // (পরবর্তীতে আমরা এখানে Timer Page এর লিংক দেব)
    if(finalDownloadLink) {
        window.location.href = finalDownloadLink; 
    } else {
        alert("Download link not found!");
    }
});
