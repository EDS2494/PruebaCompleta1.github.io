// --- DATOS INICIALES (Simulación de Base de Datos) ---
const materiaPrima = [
    { id: 1, name: 'Busbar 4*0.4 mm', code: 'BB-4MM', qty: 5803, min: 125, location: 'Almacen Nave-1', type: 'c', unit: 'pzas' },
    { id: 2, name: 'Busbar 6*0.35 mm', code: 'BB-6MM', qty: 2170, min: 228, location: 'Almacen Nave-1', type: 'v', unit: 'pzas' },
    { id: 3, name: 'Junction box 25A with 300mm', code: 'CD-25A', qty: 3150, min: 195, location: 'Almacen Nave-1', type: 'p', unit: 'pzas' },
    { id: 4, name: 'Junction box 30A with 300mm', code: 'CD-30A', qty: 150, min: 97, location: 'Almacen Nave-1', type: 'm', unit: 'pzas' },
    { id: 5, name: 'TE Junction box 25A Z-RAIL', code: 'CD-TE-JBOX', qty: 385, min: 195, location: 'Almacen Nave-1', type: 'c', unit: 'pzas' },
    { id: 6, name: 'High temperature tape', code: 'C-HT', qty: 14, min: 5, location: 'Almacen Nave-1', type: 'c', unit: 'rollos' },
    { id: 7, name: 'mono Topcon solar cells 182mm 16bb', code: 'CS-16BB', qty: 38400, min: 4680, location: 'Almacen Nave-1', type: 'c', unit: 'pzas' },
    { id: 8, name: 'mono Topcon solar cells 210mm 18bb', code: 'CS-18BB', qty: 4480, min: 2145, location: 'Almacen Nave-1', type: 'c', unit: 'pzas' },
    { id: 9, name: 'ESTAÑO KESTER 60/40', code: 'ET-KST-60-40', qty: 6, min: 1, location: 'Almacen Nave-1', type: 'c', unit: 'kg' },
    { id: 10, name: 'Front EVA 1126mm', code: 'EV-580', qty: 4118, min: 33, location: 'Almacen Nave-1', type: 'c', unit: 'm' },
];

const modulos = [
    { id: 1, name: 'MODULO SOLAR FOTOVOLTAICO SV-250-MONO', code: 'PS-450-M1', power: '250W', cells: 72, qty: 85, status: 'disponible' },
    { id: 2, name: 'MODULO SOLAR FOTOVOLTAICO SV-310-MONO', code: 'PS-550-M2', power: '310W', cells: 144, qty: 120, status: 'disponible' },
    { id: 3, name: 'MODULO SOLAR FOTOVOLTAICO SV108-390', code: 'PB-500-M3', power: '500W', cells: 72, qty: 45, status: 'disponible' },
    { id: 4, name: 'MODULO SOLAR FOTOVOLTAICO SV-350-MONO', code: 'PI-600-M4', power: '600W', cells: 144, qty: 0, status: 'agotado' },
    { id: 5, name: 'MODULO SOLAR FOTOVOLTAICO SV144-M550', code: 'PR-350-M5', power: '350W', cells: 60, qty: 200, status: 'disponible' },
    { id: 6, name: 'MODULO SOLAR FOTOVOLTAICO SV144-M550-CC', code: 'PC-200-M6', power: '200W', cells: 36, qty: 12, status: 'bajo' },
];

const movimientos = [
    { id: 'MOV-001', product: 'Celda Solar Monocristalina', type: 'entrada', qty: 100, responsible: 'Juan Perez', date: '2024-01-15', status: 'completado' },
];

// Historial de ventas para Modificación 6
let salesHistory = [
    // Ejemplo: { folio: 'FAC-123', cliente: 'Juan', items: [...], date: '...' }
];

const weeklyProduction = [
    { day: 'Lun', value: 45 }, { day: 'Mar', value: 62 }, { day: 'Mie', value: 38 },
    { day: 'Jue', value: 75 }, { day: 'Vie', value: 58 }, { day: 'Sab', value: 42 }, { day: 'Dom', value: 25 },
];

// Variables globales
let ventasList = []; // Lista temporal para la sección de Ventas
let currentEditId = null;
let currentMovement = { id: null, type: null, productType: null };

// Elementos del DOM
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const navItems = document.querySelectorAll('.nav-item[data-page]');
const pageSections = document.querySelectorAll('.page-section');
const modalOverlay = document.getElementById('modalOverlay');
const modalMovimientos = document.getElementById('modalMovimientos');
const modalVenta = document.getElementById('modalVenta');
const modalAcciones = document.getElementById('modalAcciones');
const modalTitle = document.getElementById('modalTitle');

let currentModalType = 'materia';

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    checkSession();
    handleScannerReturn(); // MODIFICACIÓN 5: Manejar retorno del escaner
    renderBarChart();
    renderMateriaPrima();
    renderModulos();
    renderMovimientos();
    renderRecentMovements();
    updateDashboard();
    renderVentas();
    renderSalesHistory(); // MODIFICACIÓN 6
    setupEventListeners();
});

function checkSession() {
    const user = localStorage.getItem('usuarioResponsable');
    if (!user) {
        window.location.href = 'index.html';
    }
}

// MODIFICACIÓN 5: Manejar retorno del escaner
function handleScannerReturn() {
    const params = new URLSearchParams(window.location.search);
    const mensaje = params.get('mensaje');
    const destino = params.get('destino'); // 'materia' o 'modulos'

    if (mensaje && destino) {
        if (destino === 'materia') {
            const input = document.getElementById('searchMateriaPrima');
            if (input) {
                input.value = mensaje;
                // Disparar evento de input para activar el filtro
                input.dispatchEvent(new Event('input'));
                // Navegar a la sección
                navigateTo('materia-prima');
            }
        } else if (destino === 'modulos') {
            const input = document.getElementById('searchModulos');
            if (input) {
                input.value = mensaje;
                input.dispatchEvent(new Event('input'));
                navigateTo('modulos');
            }
        }
        // Limpiar la URL para no reutilizar el mensaje en recargas
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

function setupEventListeners() {
    // Navegación
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
        });
    });

    // Mobile menu toggles
    document.querySelectorAll('.menu-toggle').forEach(btn => {
        if(btn) btn.addEventListener('click', toggleSidebar);
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', cerrarSesion);

    // Cerrar modales haciendo clic fuera
    [modalOverlay, modalMovimientos, modalVenta, modalAcciones].forEach(modal => {
        if(modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });
}

// --- FUNCIONES DE NAVEGACIÓN Y SESIÓN ---

function cerrarSesion() {
    localStorage.removeItem('usuarioResponsable');
    localStorage.removeItem('usuarioLogueado');
    window.location.href = 'index.html'; 
}

function navigateTo(page) {
    navItems.forEach(item => item.classList.toggle('active', item.dataset.page === page));
    
    pageSections.forEach(section => {
        section.classList.remove('active');
        if (section.id === page) {
            void section.offsetWidth; 
            section.classList.add('active');
        }
    });

    if (window.innerWidth <= 1024) sidebar.classList.remove('open');
    if(page === 'dashboard') updateDashboard();
}

function toggleSidebar() {
    sidebar.classList.toggle('open');
}

// --- BUSCADORES ---

function filterMateriaPrima() {
    const search = document.getElementById("searchMateriaPrima").value.toLowerCase();
    document.querySelectorAll("#materiaPrimaGrid .product-card").forEach(item => {
        const name = item.querySelector("h4").innerText.toLowerCase();
        const code = item.querySelector("span.mono").innerText.toLowerCase();
        item.style.display = (name.includes(search) || code.includes(search)) ? "" : "none";
    });
}

function filterModulos() {
    const search = document.getElementById("searchModulos").value.toLowerCase();
    document.querySelectorAll("#modulosGrid .product-card").forEach(item => {
        const name = item.querySelector("h4").innerText.toLowerCase();
        const code = item.querySelector("span.mono").innerText.toLowerCase();
        item.style.display = (name.includes(search) || code.includes(search)) ? "" : "none";
    });
}

// --- FUNCIONES DE RENDERIZADO ---

function renderBarChart() {
    const barChart = document.getElementById('barChart');
    const maxValue = Math.max(...weeklyProduction.map(d => d.value));
    barChart.innerHTML = weeklyProduction.map((item, index) => {
        const height = (item.value / maxValue) * 100;
        return `<div class="bar" style="height: ${height}%; animation-delay: ${index * 0.1}s"><span class="bar-label">${item.day}</span></div>`;
    }).join('');
}

function updateDashboard() {
    const totalMateriaPrima = materiaPrima.reduce((sum, item) => sum + item.qty, 0);
    const totalModulos = modulos.reduce((sum, item) => sum + item.qty, 0);
    const totalProductos = materiaPrima.length + modulos.length;
    const alertas = [...materiaPrima, ...modulos].filter(p => p.qty < (p.min || 0)).length;

    const statsGrid = document.getElementById('statsGrid');
    if(statsGrid) {
        statsGrid.innerHTML = `
            <div class="stat-card">
                <div class="flex items-center justify-between mb-3">
                    <span class="text-sm" style="color: var(--muted);">Total Productos</span>
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center" style="background: var(--accent-dim);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                    </div>
                </div>
                <div class="text-3xl font-bold">${totalProductos}</div>
                <div class="text-sm mt-1" style="color: var(--accent);">Registrados</div>
            </div>

            <div class="stat-card">
                <div class="flex items-center justify-between mb-3">
                    <span class="text-sm" style="color: var(--muted);">Materia Prima</span>
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center" style="background: rgba(59, 130, 246, 0.12);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--info)" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                    </div>
                </div>
                <div class="text-3xl font-bold">${totalMateriaPrima.toLocaleString()}</div>
                <div class="text-sm mt-1" style="color: var(--info);">Unidades en stock</div>
            </div>

            <div class="stat-card">
                <div class="flex items-center justify-between mb-3">
                    <span class="text-sm" style="color: var(--muted);">Módulos Producidos</span>
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center" style="background: rgba(245, 158, 11, 0.12);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>
                    </div>
                </div>
                <div class="text-3xl font-bold">${totalModulos}</div>
                <div class="text-sm mt-1" style="color: var(--warning);">Unidades</div>
            </div>

            <div class="stat-card">
                <div class="flex items-center justify-between mb-3">
                    <span class="text-sm" style="color: var(--muted);">Alertas</span>
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center" style="background: rgba(239, 68, 68, 0.12);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    </div>
                </div>
                <div class="text-3xl font-bold">${alertas}</div>
                <div class="text-sm mt-1" style="color: var(--danger);">Stock bajo</div>
            </div>
        `;
    }
    
    const totalInvEl = document.getElementById('totalInv');
    if(totalInvEl) totalInvEl.textContent = (totalMateriaPrima + totalModulos).toLocaleString();
}

function renderMateriaPrima() {
    const grid = document.getElementById('materiaPrimaGrid');
    grid.innerHTML = materiaPrima.map((item, index) => {
        const stockLevel = item.qty >= item.min ? 'success' : item.qty >= item.min * 0.5 ? 'warning' : 'danger';
        const percentage = Math.min((item.qty / (item.min * 2)) * 100, 100);
        return `
            <div class="product-card" style="transition-delay: ${index * 0.05}s">
                <div class="product-header">
                    <div>
                        <h4 class="font-semibold">${item.name}</h4>
                        <span class="mono text-sm" style="color: var(--muted)">${item.code}</span>
                    </div>
                    <span class="tag tag-${stockLevel}">${stockLevel === 'success' ? 'OK' : stockLevel === 'warning' ? 'Bajo' : 'Critico'}</span>
                </div>
                <div class="product-body">
                    <div class="flex justify-between mb-2">
                        <span style="color: var(--muted)">Cantidad</span>
                        <span class="font-semibold">${item.qty} ${item.unit || 'pzas'}</span>
                    </div>
                    <div class="progress-bar mb-3">
                        <div class="progress-fill" style="width: ${percentage}%; background: var(--${stockLevel === 'success' ? 'accent' : stockLevel === 'warning' ? 'warning' : 'danger'})"></div>
                    </div>
                    <div class="flex items-center gap-2 text-sm" style="color: var(--muted)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${item.location}
                    </div>
                </div>
                <div class="product-actions">
                    <button class="action-btn input" onclick="openMovModal(${item.id}, 'entrada', 'materia')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                        Entrada
                    </button>
                    <button class="action-btn output" onclick="openMovModal(${item.id}, 'salida', 'materia')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                        Salida
                    </button>
                    <button class="action-btn delete" onclick="confirmDelete('materia', ${item.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>`;
    }).join('');
    animateCards();
}

function renderModulos() {
    const grid = document.getElementById('modulosGrid');
    grid.innerHTML = modulos.map((item, index) => {
        const statusClass = item.status === 'disponible' ? 'success' : item.status === 'bajo' ? 'warning' : 'danger';
        return `
            <div class="product-card" style="transition-delay: ${index * 0.05}s">
                <div class="product-header">
                    <div>
                        <h4 class="font-semibold">${item.name}</h4>
                        <span class="mono text-sm" style="color: var(--muted)">${item.code}</span>
                    </div>
                    <span class="tag tag-${statusClass}">${item.status}</span>
                </div>
                <div class="product-body">
                    <div class="grid grid-cols-3 gap-4 mb-4">
                        <div class="text-center p-3 rounded-lg" style="background: var(--bg-secondary)">
                            <div class="text-lg font-bold" style="color: var(--accent)">${item.power}</div>
                            <div class="text-xs" style="color: var(--muted)">Potencia</div>
                        </div>
                        <div class="text-center p-3 rounded-lg" style="background: var(--bg-secondary)">
                            <div class="text-lg font-bold">${item.cells}</div>
                            <div class="text-xs" style="color: var(--muted)">Celdas</div>
                        </div>
                        <div class="text-center p-3 rounded-lg" style="background: var(--bg-secondary)">
                            <div class="text-lg font-bold">${item.qty}</div>
                            <div class="text-xs" style="color: var(--muted)">Stock</div>
                        </div>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="action-btn cart" onclick="addToVenta(${item.id})">
                        <i class="fas fa-plus"></i> Agregar a Venta
                    </button>
                    <button class="action-btn" onclick="viewDetails(${item.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn delete" onclick="confirmDelete('modulo', ${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>`;
    }).join('');
    animateCards();
}

function renderMovimientos() {
    const table = document.getElementById('movimientosTable');
    table.innerHTML = movimientos.map(item => {
        const typeClass = item.type === 'entrada' ? 'success' : 'danger';
        const statusClass = item.status === 'completado' ? 'success' : 'warning';
        return `
            <tr>
                <td class="mono" style="color: var(--muted)">${item.id}</td>
                <td class="font-medium">${item.product}</td>
                <td><span class="tag tag-${typeClass}">${item.type}</span></td>
                <td>${item.qty} unidades</td>
                <td>${item.responsible}</td>
                <td class="mono text-sm">${item.date}</td>
                <td><span class="tag tag-${statusClass}">${item.status}</span></td>
            </tr>`;
    }).join('');
}

function renderRecentMovements() {
    const tbody = document.getElementById('recentMovements');
    tbody.innerHTML = movimientos.slice(0, 5).map(item => {
        const typeClass = item.type === 'entrada' ? 'success' : 'danger';
        return `
            <tr>
                <td class="font-medium">${item.product}</td>
                <td><span class="tag tag-${typeClass}">${item.type}</span></td>
                <td>${item.qty} unid.</td>
                <td class="mono text-sm">${item.date}</td>
            </tr>`;
    }).join('');
}

// --- LÓGICA DE VENTAS ---

function addToVenta(id) {
    const product = modulos.find(p => p.id === id);
    if (!product) return;

    const existing = ventasList.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        ventasList.push({ ...product, qty: 1 });
    }
    
    renderVentas();
    showNotification('Módulo agregado a la lista de ventas');
}

function renderVentas() {
    const table = document.getElementById('ventasTable');
    const cartCount = document.getElementById('cart-count');
    
    let count = ventasList.reduce((sum, item) => sum + item.qty, 0);
    
    table.innerHTML = ventasList.map((item, index) => {
        return `
            <tr>
                <td>${item.name}<br><span class="mono text-sm" style="color:var(--muted)">${item.code}</span></td>
                <td>
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <button onclick="updateVentaQty(${index}, -1)" style="width:30px; height:30px; border-radius:5px; border:1px solid var(--border); cursor:pointer;">-</button>
                        <span style="font-weight:bold;">${item.qty}</span>
                        <button onclick="updateVentaQty(${index}, 1)" style="width:30px; height:30px; border-radius:5px; border:1px solid var(--border); cursor:pointer;">+</button>
                    </div>
                </td>
                <td>
                    <button class="action-btn delete" onclick="removeFromVenta(${index})" style="width:auto; padding:0.5rem;">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>`;
    }).join('');
    
    if(count > 0) {
        cartCount.textContent = count;
        cartCount.style.display = 'inline';
    } else {
        cartCount.style.display = 'none';
    }
}

function updateVentaQty(index, change) {
    ventasList[index].qty += change;
    if (ventasList[index].qty <= 0) {
        ventasList.splice(index, 1);
    }
    renderVentas();
}

function removeFromVenta(index) {
    ventasList.splice(index, 1);
    renderVentas();
}

// --- MODAL VENTA Y PDF ---

function abrirModalVenta() {
    if (ventasList.length === 0) {
        showNotification('La lista de ventas está vacía', 'error');
        return;
    }
    document.getElementById('inputCliente').value = '';
    document.getElementById('inputDestino').value = '';
    document.getElementById('inputOrigen').value = '';
    modalVenta.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVentaModal() {
    modalVenta.classList.remove('active');
    document.body.style.overflow = '';
}

function confirmarGenerarVenta() {
    const cliente = document.getElementById('inputCliente').value || 'Cliente General';
    const destino = document.getElementById('inputDestino').value || 'N/A';
    const origen = document.getElementById('inputOrigen').value || 'N/A';
    
    const responsible = localStorage.getItem('usuarioResponsable') || 'Desconocido';
    const date = new Date().toLocaleDateString('es-MX');
    const folio = `FAC-${Date.now().toString().slice(-6)}`;

    // 1. Dar de baja productos y registrar movimientos
    ventasList.forEach(item => {
        const product = modulos.find(p => p.id === item.id);
        if (product) {
            product.qty -= item.qty;
            if (product.qty <= 0) {
                product.qty = 0;
                product.status = 'agotado';
            } else if (product.qty < 20) {
                product.status = 'bajo';
            } else {
                product.status = 'disponible';
            }
        }
        
        movimientos.unshift({
            id: `MOV-${Date.now().toString().slice(-4)}`,
            product: item.name,
            type: 'salida',
            qty: item.qty,
            responsible,
            date: new Date().toISOString().split('T')[0],
            status: 'completado',
            notes: `Venta ${folio} - Cliente: ${cliente}`
        });
    });

    // Guardar en historial de ventas (Modificación 6)
    salesHistory.push({
        folio,
        cliente,
        destino,
        origen,
        items: [...ventasList], // Copia de los items
        date: new Date().toISOString().split('T')[0],
        responsible
    });

    // 2. Generar PDF
    generarPDF(folio, cliente, destino, origen, date, ventasList);

    // 3. Limpiar y actualizar vistas
    ventasList = [];
    closeVentaModal();
    renderVentas();
    renderModulos();
    renderMovimientos();
    renderRecentMovements();
    renderSalesHistory(); // Actualizar historial
    updateDashboard();
    
    showNotification('Venta generada y productos dados de baja');
}

function generarPDF(folio, cliente, destino, origen, date, items) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(11, 110, 79);
    doc.text('SOLARVATIO S.A. DE C.V.', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Nota de Venta', 105, 28, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text(`Folio: ${folio}`, 20, 45);
    doc.text(`Fecha: ${date}`, 20, 52);
    doc.text(`Cliente: ${cliente}`, 20, 59);
    doc.text(`Origen: ${origen}`, 20, 66);
    doc.text(`Destino: ${destino}`, 20, 73);
    
    let y = 85;
    doc.setFillColor(11, 110, 79);
    doc.rect(20, y-5, 170, 8, 'F');
    doc.setTextColor(255);
    doc.text('Producto', 22, y);
    doc.text('Cantidad', 150, y);
    
    doc.setTextColor(0);
    y += 10;
    
    items.forEach(item => {
        doc.text(item.name.substring(0, 40), 22, y);
        doc.text(item.qty.toString(), 150, y);
        y += 8;
    });
    
    doc.save(`Venta_${folio}.pdf`);
}

// --- MODIFICACIÓN 6: Funciones para Movimientos ---

function switchMovView(view, btn) {
    // Cambiar clases activas en tabs
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Cambiar vistas
    document.querySelectorAll('.mov-view').forEach(v => v.classList.remove('active'));
    document.getElementById(`mov-${view}`).classList.add('active');

    // Cargar datos si es necesario
    if (view === 'ventas') renderSalesHistory();
    if (view === 'fechas') renderMovimientosFechas([], false); // Limpiar tabla de fechas
}

function filterByDate() {
    const from = document.getElementById('dateFrom').value;
    const to = document.getElementById('dateTo').value;

    if (!from || !to) {
        showNotification('Selecciona ambas fechas', 'error');
        return;
    }

    const filtered = movimientos.filter(m => m.date >= from && m.date <= to);
    renderMovimientosFechas(filtered, true);
}

function renderMovimientosFechas(data, show) {
    const table = document.getElementById('movimientosFechasTable');
    if (!show) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--muted)">Selecciona un rango de fechas</td></tr>';
        return;
    }

    if (data.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--muted)">Sin resultados</td></tr>';
        return;
    }

    table.innerHTML = data.map(item => {
        const typeClass = item.type === 'entrada' ? 'success' : 'danger';
        return `
            <tr>
                <td class="font-medium">${item.product}</td>
                <td><span class="tag tag-${typeClass}">${item.type}</span></td>
                <td>${item.qty} unidades</td>
                <td class="mono text-sm">${item.date}</td>
            </tr>
        `;
    }).join('');
}

function renderSalesHistory() {
    const table = document.getElementById('ventasHistoryTable');
    
    if (salesHistory.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--muted)">Sin ventas registradas</td></tr>';
        return;
    }

    table.innerHTML = salesHistory.map(sale => `
        <tr>
            <td class="mono">${sale.folio}</td>
            <td>${sale.cliente}</td>
            <td class="mono text-sm">${sale.date}</td>
            <td>
                <button class="action-btn" onclick="regeneratePDF('${sale.folio}')" title="Regenerar PDF">
                    <i class="fas fa-file-pdf" style="color: var(--danger);"></i>
                </button>
                <button class="action-btn" onclick="editSale('${sale.folio}')" title="Editar y Regenerar">
                    <i class="fas fa-edit" style="color: var(--info);"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function regeneratePDF(folio) {
    const sale = salesHistory.find(s => s.folio === folio);
    if (sale) {
        generarPDF(sale.folio, sale.cliente, sale.destino, sale.origen, sale.date, sale.items);
        showNotification('PDF regenerado correctamente');
    }
}

function editSale(folio) {
    const sale = salesHistory.find(s => s.folio === folio);
    if (!sale) return;

    // Cargar datos en el modal de venta
    ventasList = [...sale.items]; // Restaurar items
    document.getElementById('inputCliente').value = sale.cliente;
    document.getElementById('inputDestino').value = sale.destino;
    document.getElementById('inputOrigen').value = sale.origen;

    // Eliminar el registro anterior (se creará uno nuevo al guardar)
    salesHistory = salesHistory.filter(s => s.folio !== folio);
    
    // Abrir modal
    renderVentas();
    abrirModalVenta();
    showNotification('Venta cargada para edición. Modifica y guarda para regenerar.', 'info');
}

// --- MODALES DE GESTIÓN (Editar, Movimientos, Eliminar) ---

function openModal(type) {
    currentModalType = type;
    currentEditId = null;
    modalTitle.textContent = type === 'materia' ? 'Nueva Materia Prima' : 'Nuevo Módulo';
    document.getElementById('productForm').reset();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function saveProduct() {
    const name = document.getElementById('productName').value;
    const code = document.getElementById('productCode').value;
    const qty = parseInt(document.getElementById('productQty').value) || 0;
    const min = parseInt(document.getElementById('productMin').value) || 10;
    const location = document.getElementById('productLocation').value;

    if (!name) {
        showNotification('Por favor ingrese el nombre del producto', 'error');
        return;
    }

    if (currentModalType === 'materia') {
        if (currentEditId !== null) {
            const index = materiaPrima.findIndex(p => p.id === currentEditId);
            if (index > -1) {
                materiaPrima[index] = { ...materiaPrima[index], name, code, qty, min, location };
            }
        } else {
            materiaPrima.push({
                id: Date.now(),
                name,
                code: code || `MP-${Date.now().toString().slice(-4)}`,
                qty,
                min,
                location: location || 'Sin ubicación',
                unit: 'pzas',
                type: 'nuevo'
            });
        }
        renderMateriaPrima();
    } else {
        if (currentEditId !== null) {
            const index = modulos.findIndex(p => p.id === currentEditId);
            if (index > -1) {
                modulos[index] = { ...modulos[index], name, code, qty };
                if (qty > 0) modulos[index].status = 'disponible';
                else modulos[index].status = 'agotado';
            }
        } else {
            modulos.push({
                id: Date.now(),
                name,
                code: code || `MOD-${Date.now().toString().slice(-4)}`,
                power: 'N/A',
                cells: 0,
                qty,
                status: qty > 0 ? 'disponible' : 'agotado'
            });
        }
        renderModulos();
    }

    closeModal();
    updateDashboard();
    showNotification('Producto guardado exitosamente');
}

function editProduct(type, id) {
    const products = type === 'materia' ? materiaPrima : modulos;
    const product = products.find(p => p.id === id);
    
    if (product) {
        currentEditId = id;
        currentModalType = type;
        
        document.getElementById('productName').value = product.name;
        document.getElementById('productCode').value = product.code;
        document.getElementById('productQty').value = product.qty;
        document.getElementById('productMin').value = product.min || 10;
        document.getElementById('productLocation').value = product.location || '';
        
        modalTitle.textContent = type === 'materia' ? 'Editar Materia Prima' : 'Editar Módulo';
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Modal de Movimientos
function openMovModal(id, type, productType) {
    const product = productType === 'materia' ? materiaPrima.find(p => p.id === id) : modulos.find(p => p.id === id);
    if (!product) return;

    currentMovement = { id, type, productType };
    
    document.getElementById('modalMovTitle').textContent = type === 'entrada' ? 'Registrar Entrada' : 'Registrar Salida';
    document.getElementById('movInfo').innerHTML = `
        <p><strong>Producto:</strong> ${product.name}</p>
        <p><strong>Código:</strong> ${product.code}</p>
        <p><strong>Stock Actual:</strong> ${product.qty} ${product.unit || 'pzas'}</p>
    `;
    
    document.getElementById('movQty').value = '';
    modalMovimientos.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMovModal() {
    modalMovimientos.classList.remove('active');
    document.body.style.overflow = '';
}

function confirmMovement() {
    const qty = parseInt(document.getElementById('movQty').value);
    
    if (!qty || qty <= 0) {
        showNotification('Ingrese una cantidad válida', 'error');
        return;
    }
    
    const product = currentMovement.productType === 'materia' 
        ? materiaPrima.find(p => p.id === currentMovement.id) 
        : modulos.find(p => p.id === currentMovement.id);

    if (currentMovement.type === 'salida' && qty > product.qty) {
        showNotification('Stock insuficiente', 'error');
        return;
    }

    const responsible = localStorage.getItem('usuarioResponsable') || 'Desconocido';
    
    const movement = {
        id: `MOV-${Date.now().toString().slice(-4)}`,
        product: product.name,
        type: currentMovement.type,
        qty,
        responsible,
        date: new Date().toISOString().split('T')[0],
        status: 'completado'
    };
    
    movimientos.unshift(movement);
    
    if (currentMovement.type === 'entrada') {
        product.qty += qty;
    } else {
        product.qty -= qty;
    }
    
    if (currentMovement.productType === 'modulo') {
        if (product.qty <= 0) product.status = 'agotado';
        else if (product.qty < 20) product.status = 'bajo';
        else product.status = 'disponible';
        renderModulos();
    } else {
        renderMateriaPrima();
    }
    
    renderMovimientos();
    renderRecentMovements();
    updateDashboard();
    closeMovModal();
    showNotification(`Movimiento de ${currentMovement.type} registrado`);
}

// Modal de Detalles y Eliminación
function viewDetails(id) {
    const product = modulos.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalAccTitle').textContent = 'Detalles del Módulo';
    document.getElementById('modalAccBody').innerHTML = `
        <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px; margin-bottom: 1rem;">
            <h4 style="margin-bottom: 0.5rem;">${product.name}</h4>
            <p class="mono" style="color: var(--muted);">${product.code}</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
            <div><strong>Potencia:</strong> ${product.power}</div>
            <div><strong>Celdas:</strong> ${product.cells}</div>
            <div><strong>Stock:</strong> ${product.qty} unidades</div>
            <div><strong>Estado:</strong> <span class="tag tag-${product.status === 'disponible' ? 'success' : 'warning'}">${product.status}</span></div>
        </div>
    `;
    document.getElementById('modalAccFooter').innerHTML = `<button class="btn-secondary" onclick="closeAccModal()">Cerrar</button>`;
    
    modalAcciones.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function confirmDelete(type, id) {
    const product = type === 'materia' ? materiaPrima.find(p => p.id === id) : modulos.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalAccTitle').textContent = 'Confirmar Eliminación';
    document.getElementById('modalAccBody').innerHTML = `
        <div style="text-align: center; padding: 1rem;">
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: var(--danger); margin-bottom: 1rem;"></i>
            <h4>¿Está seguro de eliminar este producto?</h4>
            <p style="color: var(--muted); margin-top: 0.5rem;">${product.name}</p>
            <p class="mono" style="color: var(--muted);">${product.code}</p>
        </div>
    `;
    document.getElementById('modalAccFooter').innerHTML = `
        <button class="btn-secondary" onclick="closeAccModal()">Cancelar</button>
        <button class="btn-primary" style="background: var(--danger);" onclick="deleteProduct('${type}', ${id})">Eliminar</button>
    `;
    
    modalAcciones.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAccModal() {
    modalAcciones.classList.remove('active');
    document.body.style.overflow = '';
}

function deleteProduct(type, id) {
    if (type === 'materia') {
        const index = materiaPrima.findIndex(p => p.id === id);
        if (index > -1) {
            materiaPrima.splice(index, 1);
            renderMateriaPrima();
        }
    } else {
        const index = modulos.findIndex(p => p.id === id);
        if (index > -1) {
            modulos.splice(index, 1);
            renderModulos();
        }
    }
    closeAccModal();
    updateDashboard();
    showNotification('Producto eliminado');
}

// --- UTILIDADES ---

function animateCards() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), index * 50);
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 px-6 py-3 rounded-lg font-medium z-50 slide-in';
    notification.style.background = type === 'error' ? 'var(--danger)' : type === 'info' ? 'var(--info)' : 'var(--accent)';
    notification.style.color = '#fff';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(20px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}