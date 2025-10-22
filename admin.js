// Simple admin for managing shows in localStorage
const SHOWS_STORAGE_KEY = 'armonium_shows_v1';
const DEFAULT_ADMIN_PASSWORD = 'manager123'; // Change this

function getDefaultShows() {
    return [
        { date: '2025-12-15', title: 'Club Underground', city: 'Barcelona, Spain', time: '23:00 - 06:00', ticketsUrl: '#' },
        { date: '2025-12-22', title: 'Warehouse Party', city: 'Madrid, Spain', time: '22:00 - 05:00', ticketsUrl: '#' },
        { date: '2026-01-05', title: "New Year's Eve Special", city: 'Ibiza, Spain', time: '23:30 - 08:00', ticketsUrl: '#' },
    ];
}

function readShows() {
    try {
        const raw = localStorage.getItem(SHOWS_STORAGE_KEY);
        if (!raw) return getDefaultShows();
        const shows = JSON.parse(raw);
        return Array.isArray(shows) ? shows : getDefaultShows();
    } catch (e) {
        return getDefaultShows();
    }
}

function writeShows(shows) {
    localStorage.setItem(SHOWS_STORAGE_KEY, JSON.stringify(shows));
    // Notify other tabs
    try {
        const channel = new BroadcastChannel('armonium_shows');
        channel.postMessage('shows_updated');
        channel.close();
    } catch (_) {}
}

function renderAdminList() {
    const container = document.getElementById('shows-admin-list');
    const shows = readShows()
        .slice()
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    container.innerHTML = shows.map((s, idx) => {
        return `
            <div class="admin-card" data-index="${idx}">
                <div class="admin-grid">
                    <div>
                        <label>Fecha</label>
                        <input type="date" value="${s.date}" data-field="date">
                    </div>
                    <div>
                        <label>Título</label>
                        <input type="text" value="${s.title}" data-field="title" placeholder="Nombre del evento">
                    </div>
                    <div>
                        <label>Ciudad</label>
                        <input type="text" value="${s.city}" data-field="city" placeholder="Ciudad, País">
                    </div>
                    <div>
                        <label>Horario</label>
                        <input type="text" value="${s.time || ''}" data-field="time" placeholder="23:00 - 06:00">
                    </div>
                    <div>
                        <label>Tickets URL</label>
                        <input type="url" value="${s.ticketsUrl || ''}" data-field="ticketsUrl" placeholder="https://...">
                    </div>
                </div>
                <div class="admin-actions" style="margin-top:10px;">
                    <button class="btn btn-primary" data-action="save">Guardar</button>
                    <button class="btn btn-secondary" data-action="delete">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');

    // Wire actions
    container.querySelectorAll('[data-action="save"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.admin-card');
            const idx = Number(card.dataset.index);
            const inputs = card.querySelectorAll('input[data-field]');
            const updated = { ...readShows()[idx] };
            inputs.forEach(inp => { updated[inp.dataset.field] = inp.value; });
            const all = readShows();
            all[idx] = updated;
            writeShows(all);
            alert('Guardado');
        });
    });

    container.querySelectorAll('[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.admin-card');
            const idx = Number(card.dataset.index);
            const all = readShows();
            all.splice(idx, 1);
            writeShows(all);
            renderAdminList();
        });
    });
}

function addShow() {
    const all = readShows();
    all.push({ date: new Date().toISOString().slice(0,10), title: 'Nuevo Show', city: 'Ciudad, País', time: '', ticketsUrl: '' });
    writeShows(all);
    renderAdminList();
}

function resetDefaults() {
    if (confirm('¿Restaurar lista de shows predeterminada?')) {
        writeShows(getDefaultShows());
        renderAdminList();
    }
}

function gate(isLogged) {
    document.getElementById('login-card').style.display = isLogged ? 'none' : 'block';
    document.getElementById('admin-app').style.display = isLogged ? 'block' : 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const addBtn = document.getElementById('add-show');
    const resetBtn = document.getElementById('reset-defaults');

    const logged = sessionStorage.getItem('armonium_admin_logged') === '1';
    gate(logged);
    if (logged) renderAdminList();

    loginBtn.addEventListener('click', () => {
        const pwd = document.getElementById('admin-password').value;
        if (pwd === DEFAULT_ADMIN_PASSWORD) {
            sessionStorage.setItem('armonium_admin_logged', '1');
            gate(true);
            renderAdminList();
        } else {
            alert('Contraseña incorrecta');
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('armonium_admin_logged');
        gate(false);
    });

    addBtn.addEventListener('click', addShow);
    resetBtn.addEventListener('click', resetDefaults);
});


