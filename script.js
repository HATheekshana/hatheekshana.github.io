window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    const welcomeText = document.querySelector('.gradient-welcome');
    
    // Fades the text and moves it slightly slower for a parallax feel
    if (welcomeText) {
        welcomeText.style.opacity = 1 - (scroll / 300);
        welcomeText.style.transform = `translateY(${scroll}px)`;
    }
});
window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    const welcomeText = document.getElementById('parallax-bg');
    
    // Fades the text and moves it slightly slower for a parallax feel
    if (welcomeText) {
        welcomeText.style.transform = `-translateY(${scroll * 0.3}px)`;
    }
});


// Your existing project/skills injection logic goes here
console.log("Parallax System Active");
const skills = [
    { name: "Python", level: 95, icon: "fa-brands fa-python" },
    { name: "C# / Unity", level: 80, icon: "fa-solid fa-code" },
    { name: "JavaScript", level: 75, icon: "fa-brands fa-js" },
    { name: "HTML & CSS", level: 90, icon: "fa-brands fa-css3-alt" }
];

const projects = [
    { 
        title: "Telegram Bot Studio", 
        desc: "Automated Pillow-based image generation.", 
        tech: ["Python", "Pillow"], 
        image: "images/bot-preview.png" 
    },
    { 
        title: "Unity 2D Controller", 
        desc: "Custom event-driven UI and grid systems.", 
        tech: ["C#", "Unity"], 
        image: "images/unity-preview.png" 
    },
    { 
        title: "Gameland Backend", 
        desc: "FastAPI server infrastructure on VPS.", 
        tech: ["FastAPI", "Nginx"], 
        image: "images/server-preview.png" 
    }
];

const moments = [
    { game: "Genshin", title: "AR 57 Milestone", image: "images/genshin1.jpg", icon: "fa-wand-magic-sparkles" },
    { game: "HSR", title: "New Character Pull", image: "images/hsr1.jpg", icon: "fa-star" },
    { game: "Chess", title: "Brilliant Endgame", image: "images/chess1.jpg", icon: "fa-chess-knight" },
    { game: "UCSC", title: "Campus Life", image: "images/ucsc1.jpg", icon: "fa-graduation-cap" }
];

function init() {
    // Skills
    const skillContainer = document.getElementById('skills-container');
    skills.forEach(s => {
        skillContainer.innerHTML += `
            <div>
                <div class="flex justify-between items-center mb-2">
                    <span class="text-sm font-bold text-white flex items-center gap-2">
                        <i class="${s.icon} text-sky-400"></i> ${s.name}
                    </span>
                    <span class="text-xs font-black text-slate-500">${s.level}%</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" data-level="${s.level}"></div>
                </div>
            </div>`;
    });

    setTimeout(() => {
        document.querySelectorAll('.progress-bar-fill').forEach(bar => {
            bar.style.width = bar.getAttribute('data-level') + '%';
        });
    }, 500);

    // Projects
    const projectContainer = document.getElementById('project-container');
    projects.forEach(p => {
        projectContainer.innerHTML += `
            <div class="glass-card rounded-3xl overflow-hidden p-4 group">
                <div class="h-40 bg-slate-800 rounded-2xl overflow-hidden mb-4">
                    <img src="${p.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                </div>
                <h3 class="font-bold text-white mb-1 uppercase tracking-tight">${p.title}</h3>
                <p class="text-xs text-slate-500 mb-4">${p.desc}</p>
                <div class="flex gap-2">
                    ${p.tech.map(t => `<span class="text-[9px] font-bold text-sky-500 bg-sky-500/10 px-2 py-0.5 rounded">${t}</span>`).join('')}
                </div>
            </div>`;
    });

    // Moments
    const momentContainer = document.getElementById('moments-container');
    moments.forEach(m => {
        momentContainer.innerHTML += `
            <div class="relative aspect-square rounded-xl overflow-hidden bg-slate-800 group cursor-pointer">
                <img src="${m.image}" class="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition duration-500">
                <div class="absolute bottom-0 left-0 p-3 w-full bg-gradient-to-t from-slate-950/80 to-transparent">
                    <p class="text-[8px] font-black text-sky-400 uppercase tracking-widest mb-0.5">${m.game}</p>
                    <h4 class="text-white text-[10px] font-bold truncate">${m.title}</h4>
                </div>
            </div>`;
    });

    document.getElementById('year').textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', init);