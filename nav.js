document.addEventListener('DOMContentLoaded', () => {
    const categories = [
        {
            name: "Theorems",
            items: [
                { name: "Triangle Angle Sum", path: "triangle-angle-sum.html" },
                { name: "Pythagorean Theorem", path: "pythagorean-theorem.html" },
                { name: "Exterior Angle Theorem", path: "exterior-angle-theorem.html" },
                { name: "Midpoint Theorem", path: "midpoint-theorem.html" },
                { name: "Thales's Theorem", path: "thales-theorem.html" }
            ]
        },
        {
            name: "Corollaries",
            items: [
                { name: "Equiangular Corollary", path: "equiangular-corollary.html" },
                { name: "Right Triangle Corollary", path: "right-triangle-corollary.html" },
                { name: "Third Angle Corollary", path: "third-angle-corollary.html" }
            ]
        },
        {
            name: "Lemmas",
            items: [
                { name: "Isosceles Triangle Lemma", path: "isosceles-triangle-lemma.html" },
                { name: "Similarity Lemma", path: "similarity-lemma.html" }
            ]
        },
        {
            name: "Congruence",
            items: [
                { name: "CPCTC", path: "cpctc.html" }
            ]
        },
        {
            name: "Criterion",
            items: [
                { name: "SSS Postulate", path: "sss.html" },
                { name: "SAS Postulate", path: "sas.html" },
                { name: "ASA Postulate", path: "asa.html" },
                { name: "AAS Postulate", path: "aas.html" },
                { name: "HL Postulate", path: "hl.html" }
            ]
        }
    ];

    const isHome = !window.location.pathname.includes('/tools/');
    const basePath = isHome ? 'tools/' : '';
    const homePath = isHome ? 'index.html' : '../index.html';

    // 1. Identify current page for breadcrumbs
    let currentCategory = "";
    let currentItem = "";
    
    if (!isHome) {
        const filename = window.location.pathname.split('/').pop();
        categories.forEach(cat => {
            const item = cat.items.find(i => i.path === filename);
            if (item) {
                currentCategory = cat.name;
                currentItem = item.name;
            }
        });
    }

    // 2. Build Navbar HTML
    const navHTML = `
        <nav class="nav-glass sticky top-0 px-6 py-2">
            <div class="max-w-7xl mx-auto flex items-center justify-between">
                <div class="flex items-center gap-6">
                    <a href="${homePath}" class="text-xl font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-70">
                        △ <span class="hidden sm:inline">Triangles</span>
                    </a>
                    <div class="h-6 w-px bg-slate-200"></div>
                    <div class="flex items-center text-sm font-medium text-slate-500">
                        <a href="${homePath}" class="breadcrumb-item hover:text-blue-600 transition-colors">Home</a>
                        ${currentCategory ? `<span class="breadcrumb-item">${currentCategory}</span>` : ''}
                        ${currentItem ? `<span class="text-slate-900 font-semibold">${currentItem}</span>` : ''}
                    </div>
                </div>
                
                <button id="menu-toggle" class="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </nav>

        <div id="menu-overlay" class="menu-overlay"></div>
        <aside id="hamburger-menu" class="hamburger-menu">
            <div class="p-6 flex items-center justify-between border-b border-slate-100">
                <h2 class="text-lg font-bold">Tool Library</h2>
                <button id="menu-close" class="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div class="flex-1 overflow-y-auto p-6 space-y-8">
                ${categories.map(cat => `
                    <section>
                        <h3 class="menu-section-title">${cat.name}</h3>
                        <div class="space-y-1">
                            ${cat.items.map(item => `
                                <a href="${basePath}${item.path}" class="menu-link ${currentItem === item.name ? 'bg-blue-50 text-blue-600' : ''}">
                                    ${item.name}
                                </a>
                            `).join('')}
                        </div>
                    </section>
                `).join('')}
            </div>
        </aside>
    `;

    // Inject Navbar at the top of body
    document.body.insertAdjacentHTML('afterbegin', navHTML);

    // 3. Toggle Logic
    const toggle = document.getElementById('menu-toggle');
    const close = document.getElementById('menu-close');
    const menu = document.getElementById('hamburger-menu');
    const overlay = document.getElementById('menu-overlay');

    const openMenu = () => {
        menu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        menu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    toggle.addEventListener('click', openMenu);
    close.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
});
