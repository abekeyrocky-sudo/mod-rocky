
// ২. Dark Mode Logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// চেক করা যে আগে থেকে ডার্ক মোড অন ছিল কি না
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


// ৩. ডাইনামিক্যালি ফায়ারবেস থেকে ডাটা এনে হোমপেজে দেখানো
function fetchAppsFromDatabase() {
    const appGrid = document.getElementById('appGrid');
    if(!appGrid) return; // হোমপেজে না থাকলে কাজ করবে না

    // ডাটাবেসের 'apps' কালেকশন থেকে ডাটা আনা (নতুন আপলোড করা অ্যাপ আগে দেখাবে)
    db.collection("apps").orderBy("timestamp", "desc").onSnapshot((querySnapshot) => {
        appGrid.innerHTML = ""; // লোডিং টেক্সট মুছে ফেলা
        
        querySnapshot.forEach((doc) => {
            const app = doc.data();
            const appId = doc.id; // ফায়ারবেসের অটো জেনারেটেড আইডি

            const cardHTML = `
                <div class="app-card" onclick="openDetails('${appId}')">
                    <div class="card-bg"></div>
                    <img src="${app.icon}" alt="${app.name}" class="app-icon" onerror="this.src='https://via.placeholder.com/70'">
                    <span class="badge">Mods</span>
                    <h3>${app.name}</h3>
                    <p>${app.category}</p>
                    <div class="card-footer">
                        <span><i class="fa-brands fa-android"></i> ${app.version}</span>
                        <span><i class="fa-solid fa-bolt" style="color: #2ed573;"></i></span>
                    </div>
                </div>
            `;
            appGrid.innerHTML += cardHTML;
        });
    });
}

// পেজ লোড হলে ফাংশন কল করা
window.onload = fetchAppsFromDatabase;

// ৫. ★ হোমপেজ থেকে ডিটেইলস পেজে যাওয়ার ক্লিন লজিক (No Ads) ★
function openDetails(appId) {
    // কোনো অ্যাড ওপেন হবে না, ক্লিক করা মাত্রই সরাসরি details পেজে চলে যাবে
    window.location.href = `details.html?id=${appId}`;
}
// ৬. Sidebar Logic
const openMenuBtn = document.getElementById('openMenu');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebarMenu');
const sidebarOverlay = document.getElementById('sidebarOverlay');

// মেনু ওপেন করার ফাংশন
openMenuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
});

// মেনু ক্লোজ করার ফাংশন
function closeMenu() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

closeSidebarBtn.addEventListener('click', closeMenu);
sidebarOverlay.addEventListener('click', closeMenu); // কালো জায়গায় ক্লিক করলেও বন্ধ হবে