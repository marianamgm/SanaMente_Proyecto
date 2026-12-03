// @ts-nocheck
export function initializeSanamenteDemo(): void {

        const API_BASE_URL = 'http://localhost:3000/api';

        async function apiRequest(path, options = {}) {
            let response;
            try {
                response = await fetch(`${API_BASE_URL}${path}`, {
                    ...options,
                    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
                });
            } catch (error) {
                throw new Error('No se pudo conectar con el backend. Verifica que esté activo en http://localhost:3000.');
            }

            const body = await response.json().catch(() => ({}));
            if (!response.ok) {
                const detail = body.error || `Error HTTP ${response.status}`;
                throw new Error(detail);
            }
            return body;
        }

        function setFormBusy(form, busy, label) {
            const button = form.querySelector('button[type="submit"]');
            if (!button) return;
            if (busy) {
                button.dataset.originalHtml = button.innerHTML;
                button.disabled = true;
                button.classList.add('opacity-60', 'cursor-wait');
                button.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>${label}</span>`;
            } else {
                button.disabled = false;
                button.classList.remove('opacity-60', 'cursor-wait');
                if (button.dataset.originalHtml) button.innerHTML = button.dataset.originalHtml;
            }
        }

        function showFormError(error) {
            showToast(`Error al guardar: ${error.message}`);
        }

        // Estado de presentación para catálogos que aún no tienen endpoints de lectura.
        const mockData = {
            users: [
                { id: 1, name: "Dra. Claudia Morales", email: "c.morales@sanamente.org", role: "Administrador", spec: "Dirección Médica", shift: "Completo" },
                { id: 2, name: "Dr. Roberto Silva", email: "r.silva@sanamente.org", role: "Médico", spec: "Adictología y Psiquiatría", shift: "Matutino" },
                { id: 3, name: "Lic. Mariana Ríos", email: "m.rios@sanamente.org", role: "Psicólogo", spec: "Psicoterapia Cognitivo-Conductual", shift: "Vespertino" },
                { id: 4, name: "Ing. Carlos Mendoza", email: "carlos.mendoza@gmail.com", role: "Tutor", spec: "Tutor de Carlos Mendoza Jr.", shift: "N/A" },
                { id: 5, name: "Sra. Beatriz Juárez", email: "b.juarez@outlook.com", role: "Tutor", spec: "Tutor de Laura Gómez", shift: "N/A" }
            ],

            // TABLA SQL: PACIENTES
            patients: [
                { id: 1, name: "Carlos Mendoza Jr.", dob: "1998-04-12", tutorId: 4, tutorName: "Ing. Carlos Mendoza", status: "En tratamiento", addiction: "Alcohol / Ansiolíticos", bed: "Cama 04", date: "2026-01-10" },
                { id: 2, name: "Laura Gómez", dob: "2001-09-23", tutorId: 5, tutorName: "Sra. Beatriz Juárez", status: "En tratamiento", addiction: "Metanfetaminas", bed: "Cama 12", date: "2026-02-01" },
                { id: 3, name: "Fernando Rincón", dob: "1989-11-05", tutorId: 6, tutorName: "Lic. Fernando Castro", status: "Alta", addiction: "Opioides", bed: "Ambulatorio", date: "2025-09-15" }
            ],

            // TABLA SQL: PAGOS_CUOTAS
            payments: [
                { id: 101, patientName: "Carlos Mendoza Jr.", tutorName: "Ing. Carlos Mendoza", amount: 12500, dueDate: "2026-02-15", status: "Pagado", method: "Transferencia" },
                { id: 102, patientName: "Laura Gómez", tutorName: "Sra. Beatriz Juárez", amount: 12500, dueDate: "2026-03-01", status: "Pendiente", method: "Tarjeta Débito" },
                { id: 103, patientName: "Carlos Mendoza Jr.", tutorName: "Ing. Carlos Mendoza", amount: 12500, dueDate: "2026-03-15", status: "Pendiente", method: "Efectivo" }
            ],

            // COLECCIÓN NOSQL: EXPEDIENTES_CLINICOS (POR PACIENTE)
            clinicalRecords: {
                1: {
                    substances: ["Alcohol", "Alprazolam"],
                    conditions: ["Gastritis crónica", "Sin alergias a medicamentos"],
                    phases: [
                        { name: "Fase 1: Desintoxicación", status: "Completada", progress: "100%" },
                        { name: "Fase 2: Terapia Cognitiva", status: "En proceso", progress: "60%" },
                        { name: "Fase 3: Reinserción", status: "Pendiente", progress: "0%" }
                    ],
                    logs: [
                        { date: "2026-02-28 09:30 AM", doctor: "Lic. Mariana Ríos", anxiety: 4, meds: ["Sertralina 50mg"], notes: "Buena integración en dinámica grupal sobre manejo de la ira.", crisis: "Sin eventualidades." },
                        { date: "2026-02-25 04:00 PM", doctor: "Dr. Roberto Silva", anxiety: 7, meds: ["Diazepam 5mg", "Sertralina 50mg"], notes: "Refiere craving moderado durante la tarde.", crisis: "Controlado mediante ejercicios de respiración guiada." }
                    ]
                },
                2: {
                    substances: ["Metanfetaminas"],
                    conditions: ["Insomnio severo", "Alergia a la Penicilina"],
                    phases: [
                        { name: "Fase 1: Estabilización Psiquiátrica", status: "En proceso", progress: "40%" },
                        { name: "Fase 2: Rehabilitación Física", status: "Pendiente", progress: "0%" },
                        { name: "Fase 3: Apoyo Familiar", status: "Pendiente", progress: "0%" }
                    ],
                    logs: [
                        { date: "2026-02-27 11:00 AM", doctor: "Dr. Roberto Silva", anxiety: 8, meds: ["Olanzapina 5mg"], notes: "Monitoreo constante por alteración de sueño.", crisis: "Episodio de ansiedad leve por la madrugada." }
                    ]
                },
                3: {
                    substances: ["Fentanilo / Opioides"],
                    conditions: ["Episodios depresivos previos"],
                    phases: [
                        { name: "Fase 1", status: "Completada", progress: "100%" },
                        { name: "Fase 2", status: "Completada", progress: "100%" },
                        { name: "Fase 3: Seguimiento Externo", status: "En proceso", progress: "90%" }
                    ],
                    logs: [
                        { date: "2026-01-15 10:00 AM", doctor: "Lic. Mariana Ríos", anxiety: 2, meds: ["Ninguno"], notes: "Paciente dado de alta acude a su consulta de mantenimiento mensual.", crisis: "Ninguna." }
                    ]
                }
            }
        };

        let activeRole = "Administrador";
        let activeUserId = 1;
        const roleProfiles = {
            "Administrador": { userId: 1, name: "Dra. Claudia Morales", displayRole: "Administrador", initials: "CM" },
            "Médico": { userId: 2, name: "Dr. Roberto Silva", displayRole: "Médico Adictólogo", initials: "RS" },
            "Psicólogo": { userId: 3, name: "Lic. Mariana Ríos", displayRole: "Psicóloga Clínica", initials: "MR" },
            "Tutor": { userId: 4, name: "Ing. Carlos Mendoza", displayRole: "Tutor Familiar", initials: "CM" }
        };
        const roleScreens = {
            "Administrador": ["screen-2", "screen-3", "screen-4", "screen-5", "screen-6", "screen-7"],
            "Médico": ["screen-2", "screen-5", "screen-6"],
            "Psicólogo": ["screen-2", "screen-5", "screen-6"],
            "Tutor": ["screen-8"]
        };
        let chartOccupancy = null;
        let chartPayments = null;

        // INICIALIZACIÓN DE LA APLICACIÓN
        const bootDemo = async function() {
            renderPatientsGrid();
            renderSpecialistsGrid();
            renderPaymentsTable();
            initCharts();
            await loadPatientsFromDatabase();
            const initialPatientId = document.getElementById('timeline-patient-select').value;
            if (initialPatientId) await loadPatientTimeline(initialPatientId);
        };

        async function loadPatientsFromDatabase() {
            try {
                const response = await apiRequest('/sql/pacientes');
                if (!Array.isArray(response.data) || response.data.length === 0) return;
                mockData.patients = response.data;
                renderPatientsGrid();
                renderPatientSelectors();
            } catch (error) {
                console.error('No se pudieron cargar los pacientes guardados:', error);
            }
        }

        function renderPatientSelectors() {
            const patients = mockData.patients;
            ['nosql-patient-select', 'timeline-patient-select'].forEach(selectId => {
                const select = document.getElementById(selectId);
                const previousValue = select.value;
                select.innerHTML = '';
                patients.forEach(patient => {
                    const option = document.createElement('option');
                    option.value = patient.id;
                    option.textContent = selectId === 'nosql-patient-select'
                        ? `${patient.name} (Sustancia: ${patient.addiction})`
                        : `${patient.name} — Folio #${patient.id}`;
                    select.appendChild(option);
                });
                if (patients.some(patient => String(patient.id) === previousValue)) {
                    select.value = previousValue;
                } else if (patients.length) {
                    select.value = patients[0].id;
                }
            });
        }
        function autoFillLogin() {
            const val = document.getElementById('login-user-select').value;
            const emailInput = document.getElementById('login-email');
            
            if(val === 'admin') emailInput.value = "c.morales@sanamente.org";
            if(val === 'medico') emailInput.value = "r.silva@sanamente.org";
            if(val === 'psicologo') emailInput.value = "m.rios@sanamente.org";
            if(val === 'tutor') emailInput.value = "carlos.mendoza@gmail.com";
        }

        function handleLogin(e) {
            e.preventDefault();
            const val = document.getElementById('login-user-select').value;
            const loginRoles = {
                admin: "Administrador",
                medico: "Médico",
                psicologo: "Psicólogo",
                tutor: "Tutor"
            };

            setActiveRole(loginRoles[val]);
            document.getElementById('login-screen').classList.add('hidden');
            showToast(`Bienvenido/a. Sesión iniciada con rol de ${activeRole}`);
        }

        function logout() {
            document.getElementById('login-screen').classList.remove('hidden');
        }

        function changeRole(newRole) {
            setActiveRole(newRole);
            showToast(`Simulador: Cambiado a Rol de ${activeRole}`);
        }

        function setActiveRole(role) {
            const profile = roleProfiles[role];
            if(!profile) return;

            activeRole = role;
            activeUserId = profile.userId;
            document.getElementById('role-selector').value = role;
            updateUserInfo(profile.name, profile.displayRole, profile.initials);
            updateRoleVisuals(activeRole);
            applyRolePermissions();
        }

        function updateRoleVisuals(role) {
            const roleIcons = {
                "Administrador": "bi-person-gear",
                "Médico": "bi-heart-pulse",
                "Psicólogo": "bi-brain",
                "Tutor": "bi-people"
            };
            const iconClass = roleIcons[role] || "bi-person-badge";
            document.getElementById('role-selector-icon').className = `bi ${iconClass} mr-1`;
            document.getElementById('active-role-icon').className = `bi ${iconClass} mr-1`;
            document.getElementById('active-role-text').innerText = `Rol Activo: ${role}`;
        }
        function updateUserInfo(name, role, initials) {
            document.getElementById('user-display-name').innerText = name;
            document.getElementById('user-display-role').innerText = role;
            document.getElementById('user-avatar').innerText = initials;
            updateRoleVisuals(role);
        }

        function applyRolePermissions() {
            updateRoleVisuals(activeRole);
            const allowedScreens = roleScreens[activeRole] || roleScreens["Administrador"];

            ["screen-2", "screen-3", "screen-4", "screen-5", "screen-6", "screen-7", "screen-8"].forEach(screenId => {
                const navButton = document.getElementById(`nav-${screenId}`);
                if(navButton) navButton.classList.toggle('hidden', !allowedScreens.includes(screenId));
            });

            document.getElementById('nav-heading').innerText = activeRole === "Tutor" ? "Portal familiar" : "Módulos del Sistema";
            document.querySelector('#nav-screen-2 span').innerText = activeRole === "Administrador" ? "2. Directorio de Pacientes" : "Mis pacientes";
            document.querySelector('#nav-screen-5 span').innerText = "Bitácoras clínicas";
            document.querySelector('#nav-screen-6 span').innerText = "Expedientes clínicos";

            if(activeRole === "Tutor") renderFamilyDashboard();
            navigateTo(allowedScreens[0]);
        }

        // --- NAVEGACIÓN SPA ---
        function navigateTo(screenId) {
            const allowedScreens = roleScreens[activeRole] || roleScreens["Administrador"];
            if(!allowedScreens.includes(screenId)) screenId = allowedScreens[0];

            // Ocultar todas las pantallas
            document.querySelectorAll('.screen-content').forEach(s => s.classList.add('hidden'));
            
            // Mostrar seleccionada
            const target = document.getElementById(screenId);
            if(target) target.classList.remove('hidden');

            // Actualizar botones del sidebar
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-slate-800', 'text-white');
                btn.classList.add('text-slate-300');
            });
            const activeBtn = document.getElementById(`nav-${screenId}`);
            if(activeBtn) {
                activeBtn.classList.add('bg-slate-800', 'text-white');
            }

            // Actualizar títulos
            const titles = {
                'screen-2': ['Catálogo de Pacientes (Directorio Interno)', 'Visión global de ingresos y estatus clínico'],
                'screen-3': ['Catálogo de Especialistas y Personal', 'Directorio del equipo multidisciplinario'],
                'screen-4': ['Gestión de Internamiento', 'Registro del paciente, tutor y cuota'],
                'screen-5': ['Bitácora y Notas Clínicas', 'Registro de evolución y observaciones clínicas'],
                'screen-6': ['Historial Clínico y Línea del Tiempo', 'Antecedentes y evoluciones del paciente'],
                'screen-7': ['Reportes Administrativos y Financieros', 'Resumen de cuotas, ocupación y pagos'],
                'screen-8': ['Portal Familiar', 'Seguimiento general y cuotas del paciente vinculado']
            };

            if(titles[screenId]) {
                document.getElementById('current-screen-title').innerText = titles[screenId][0];
                document.getElementById('current-screen-desc').innerText = titles[screenId][1];
            }
        }

        function renderFamilyDashboard() {
            const dashboard = document.getElementById('family-dashboard');
            const patient = mockData.patients.find(p => p.tutorId === activeUserId);

            if(!patient) {
                dashboard.innerHTML = `
                    <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 class="font-bold text-slate-900">No hay un paciente vinculado</h3>
                        <p class="text-sm text-slate-600 mt-2">Contacta a la clínica para asociar tu cuenta familiar con un paciente.</p>
                    </div>
                `;
                return;
            }

            const record = mockData.clinicalRecords[patient.id];
            const phases = record ? record.phases : [];
            const payments = mockData.payments.filter(p => p.patientName === patient.name);
            const phaseCards = phases.map(phase => `
                <div class="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <p class="font-bold text-slate-800 text-sm">${phase.name}</p>
                    <p class="text-xs text-teal-700 font-semibold mt-2">${phase.status}</p>
                    <div class="w-full bg-slate-200 rounded-full h-2 mt-3">
                        <div class="bg-teal-600 h-2 rounded-full" style="width: ${phase.progress}"></div>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">${phase.progress} de avance</p>
                </div>
            `).join('');
            const paymentRows = payments.map(payment => `
                <tr class="border-t border-slate-100">
                    <td class="px-4 py-3 text-slate-700">${payment.dueDate}</td>
                    <td class="px-4 py-3 font-semibold text-slate-800">$${payment.amount.toLocaleString()} MXN</td>
                    <td class="px-4 py-3 ${payment.status === "Pagado" ? "text-emerald-700" : "text-amber-700"} font-semibold">${payment.status}</td>
                </tr>
            `).join('');

            dashboard.innerHTML = `
                <section class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p class="text-xs text-teal-700 font-bold uppercase tracking-wider">Paciente vinculado a tu cuenta</p>
                    <h3 class="text-xl font-extrabold text-slate-900 mt-2">${patient.name}</h3>
                    <p class="text-sm text-slate-600 mt-2">Estado del tratamiento: <strong>${patient.status}</strong></p>
                </section>
                <section class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <div>
                        <h3 class="font-bold text-slate-900">Avance general del tratamiento</h3>
                        <p class="text-xs text-slate-500 mt-1">Consulta el estado de cada fase de seguimiento.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        ${phaseCards || '<p class="text-sm text-slate-500">Aún no hay fases de tratamiento registradas.</p>'}
                    </div>
                </section>
                <section class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div class="p-5">
                        <h3 class="font-bold text-slate-900">Cuotas de este paciente</h3>
                        <p class="text-xs text-slate-500 mt-1">Solo se muestran los pagos asociados al paciente vinculado.</p>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs">
                            <thead class="bg-slate-50 text-slate-500 uppercase font-bold">
                                <tr><th class="px-4 py-3">Fecha límite</th><th class="px-4 py-3">Monto</th><th class="px-4 py-3">Estatus</th></tr>
                            </thead>
                            <tbody>${paymentRows || '<tr><td class="px-4 py-3 text-slate-500" colspan="3">No hay cuotas registradas.</td></tr>'}</tbody>
                        </table>
                    </div>
                </section>
            `;
        }

        function toggleMobileSidebar() {
            document.getElementById('sidebar').classList.toggle('hidden');
        }

        // --- PANTALLA 2: RENDER PACIENTES ---
        function renderPatientsGrid() {
            const grid = document.getElementById('patients-grid');
            grid.innerHTML = '';

            mockData.patients.forEach(p => {
                let badgeClass = "bg-teal-50 text-teal-700 border-teal-200";
                if(p.status === 'Alta') badgeClass = "bg-blue-50 text-blue-700 border-blue-200";

                const card = document.createElement('div');
                card.className = "bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4";
                card.innerHTML = `
                    <div>
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded">ID: #${p.id}</span>
                            <span class="text-xs px-2.5 py-0.5 rounded-full font-bold border ${badgeClass}">${p.status}</span>
                        </div>
                        <h4 class="font-bold text-slate-900 text-base mb-1">${p.name}</h4>
                        <p class="text-xs text-slate-500 mb-3"><i class="fa-solid fa-triangle-exclamation text-amber-500 mr-1"></i> Adicción: <strong>${p.addiction}</strong></p>
                        
                        <div class="text-xs space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <p class="text-slate-600"><strong>Tutor Legal:</strong> ${p.tutorName}</p>
                            <p class="text-slate-600"><strong>Ubicación/Cama:</strong> ${p.bed}</p>
                            <p class="text-slate-600"><strong>Ingreso:</strong> ${p.date}</p>
                        </div>
                    </div>

                    <div class="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                        <button onclick="navigateTo('screen-6'); loadPatientTimeline(${p.id});" class="flex-1 py-2 bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-700 text-xs font-bold rounded-xl transition text-center">
                            Ver Expediente
                        </button>
                        <button onclick="navigateTo('screen-5')" class="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition">
                            + Bitacora</button>
                        ${p.hasAdmission && p.status !== 'Alta'
                            ? `<button onclick="dischargePatient(${p.id})" class="w-full py-2 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 text-xs font-bold rounded-xl transition"><i class="fa-solid fa-user-check mr-1"></i>Dar de alta medica</button>`
                            : p.status === 'Alta'
                                ? '<span class="w-full py-2 text-center bg-blue-50 text-blue-700 text-xs font-bold rounded-xl">Alta medica</span>'
                                : ''}
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        async function dischargePatient(patientId) {
            const patient = mockData.patients.find(item => String(item.id) === String(patientId));
            if (!patient || patient.status === 'Alta' || !patient.hasAdmission) return;

            try {
                await apiRequest(`/sql/pacientes/${encodeURIComponent(patientId)}/alta`, { method: 'PATCH' });
                patient.status = 'Alta';
                patient.hasAdmission = true;
                patient.date = new Date().toISOString().slice(0, 10);
                renderPatientsGrid();
                filterPatientsList();
                showToast(`${patient.name} fue dado/a de alta medica`);
            } catch (error) {
                showFormError(error);
            }
        }
        function filterPatientsList() {
            const query = document.getElementById('patient-search').value.toLowerCase();
            const statusFilter = document.getElementById('patient-status-filter').value;

            const cards = document.getElementById('patients-grid').children;
            let i = 0;
            mockData.patients.forEach(p => {
                const matchesName = p.name.toLowerCase().includes(query) || p.tutorName.toLowerCase().includes(query);
                const matchesStatus = statusFilter === '' || p.status === statusFilter;

                if(cards[i]) {
                    cards[i].style.display = (matchesName && matchesStatus) ? 'flex' : 'none';
                }
                i++;
            });
        }

        // --- PANTALLA 3: RENDER ESPECIALISTAS ---
        function renderSpecialistsGrid() {
            const container = document.getElementById('specialists-grid');
            container.innerHTML = '';

            mockData.users.filter(u => u.role !== 'Tutor').forEach(spec => {
                const card = document.createElement('div');
                card.className = "bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4";
                card.innerHTML = `
                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cobalt-800 to-teal-600 text-white flex items-center justify-center font-extrabold text-lg shadow-md shrink-0">
                        ${spec.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                    </div>
                    <div class="min-w-0 flex-1">
                        <span class="text-[10px] bg-cobalt-50 text-cobalt-800 font-bold px-2 py-0.5 rounded border border-cobalt-200">${spec.role}</span>
                        <h4 class="font-bold text-slate-900 text-sm mt-1 truncate">${spec.name}</h4>
                        <p class="text-xs text-slate-500 truncate">${spec.spec}</p>
                        <p class="text-[10px] text-slate-400 mt-1"><i class="fa-solid fa-clock mr-1"></i> Turno: ${spec.shift}</p>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        // --- PANTALLA 4: PROCESO TRANSACCIONAL SQL ---
        async function processInternmentTransaction(e) {
            e.preventDefault();
            const form = e.currentTarget;
            setFormBusy(form, true, 'Guardando en PostgreSQL...');

            const name = document.getElementById('sql-patient-name').value;
            const dob = document.getElementById('sql-patient-dob').value;
            const tutorSelect = document.getElementById('sql-tutor-select');
            const tutorName = tutorSelect.options[tutorSelect.selectedIndex].text.split('(')[0].trim();
            const treatment = document.getElementById('sql-treatment-type').value;
            const amount = parseFloat(document.getElementById('sql-fee-amount').value);
            const releaseDate = document.getElementById('sql-release-date').value;
            const today = new Date().toISOString().slice(0, 10);
            const userOptions = {
                '4': { nombre: 'Ing. Carlos Mendoza', email: 'carlos.mendoza@gmail.com' },
                '5': { nombre: 'Sra. Beatriz Juárez', email: 'b.juarez@outlook.com' },
                '6': { nombre: 'Lic. Fernando Castro', email: 'f.castro@sanamente.org' }
            };
            const selectedUser = userOptions[tutorSelect.value];
            const payload = {
                user: { ...selectedUser, telefono: null },
                patient: { nombre: name, fechaNacimiento: dob, diagnostico: treatment },
                stay: { fechaIngreso: today, fechaSalida: releaseDate, estado: 'activo' },
                contract: { montoTotal: amount, fechaInicio: today, fechaFin: releaseDate, estado: 'vigente' },
                payment: { monto: amount, fechaVencimiento: releaseDate, estado: 'pendiente' }
            };

            try {
                const result = await apiRequest('/sql/internamientos', {
                    method: 'POST', body: JSON.stringify(payload)
                });
                const patientId = result.paciente.id;
                const patient = {
                    id: patientId, name, dob, tutorId: tutorSelect.value, tutorName,
                    status: 'En tratamiento', addiction: treatment, bed: 'Por asignar', date: today, hasAdmission: true
                };
                mockData.patients.push(patient);
                renderPatientSelectors();
                
                mockData.payments.push({
                    id: result.cuotaInicial.id, patientName: name, tutorName, amount,
                    dueDate: releaseDate, status: 'Pendiente', method: 'Suscripción Contrato'
                });
                renderPatientsGrid();
                renderPaymentsTable();
                updateChartsData();

                let notice = 'Internamiento, contrato y cuota guardados en PostgreSQL.';
                try {
                    await apiRequest(`/nosql/expedientes/${encodeURIComponent(patientId)}`, {
                        method: 'PUT',
                        body: JSON.stringify({ diagnostico: treatment, antecedentes: { tratamientoIngreso: treatment } })
                    });
                } catch (mongoError) {
                    notice += ` Expediente MongoDB pendiente: ${mongoError.message}`;
                }
                showToast(notice);
                form.reset();
                navigateTo('screen-2');
            } catch (error) {
                showFormError(error);
            } finally {
                setFormBusy(form, false);
            }
        }

        // --- PANTALLA 5: REGISTRO NOSQL FLEXIBLE ---
        function addMedicationTag() {
            const input = document.getElementById('nosql-med-input');
            const val = input.value.trim();
            if(!val) return;

            const container = document.getElementById('meds-tags-container');
            const tag = document.createElement('span');
            tag.className = "bg-teal-50 text-teal-800 text-xs px-2.5 py-1 rounded-lg border border-teal-200 flex items-center gap-2";
            tag.innerHTML = `${val} <i class="fa-solid fa-xmark cursor-pointer" onclick="this.parentElement.remove()"></i>`;
            container.appendChild(tag);
            input.value = '';
        }

        function addCustomNoSQLField() {
            const container = document.getElementById('custom-fields-container');
            const div = document.createElement('div');
            div.className = "flex gap-2 items-center";
            div.innerHTML = `
                <input type="text" placeholder="Clave (ej. horas_sueño)" class="w-1/3 px-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none">
                <input type="text" placeholder="Valor (ej. 6.5 hrs)" class="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none">
                <button type="button" onclick="this.parentElement.remove()" class="text-rose-500 p-1"><i class="fa-solid fa-trash"></i></button>
            `;
            container.appendChild(div);
        }

        async function saveNoSQLLog(e) {
            e.preventDefault();
            const form = e.currentTarget;
            setFormBusy(form, true, 'Guardando en MongoDB...');
            const patientId = document.getElementById('nosql-patient-select').value;
            const anxiety = document.getElementById('nosql-anxiety-range').value;
            const therapy = document.getElementById('nosql-therapy-notes').value || "Sin notas de terapia.";
            const crisis = document.getElementById('nosql-crisis-notes').value || "Sin crisis reportadas.";

            // Extraer medicamentos
            const meds = [];
            document.querySelectorAll('#meds-tags-container span').forEach(el => {
                meds.push(el.innerText.trim());
            });
            const customFields = {};
            document.querySelectorAll('#custom-fields-container > div').forEach(row => {
                const [keyInput, valueInput] = row.querySelectorAll('input');
                const key = keyInput?.value.trim();
                if (key) customFields[key] = valueInput?.value.trim() || '';
            });

            const payload = {
                fecha: new Date().toISOString(),
                nivelAnsiedad: Number(anxiety),
                medicamentos: (meds.length ? meds : ['Ninguno']).map(nombre => ({ nombre })),
                notasTerapia: therapy,
                crisis: { ocurrio: !/sin crisis|ninguna/i.test(crisis), descripcion: crisis },
                camposExtra: { profesional: activeRole, ...customFields }
            };

            try {
                await apiRequest(`/nosql/expedientes/${encodeURIComponent(patientId)}/bitacoras`, {
                    method: 'POST', body: JSON.stringify(payload)
                });
                showToast('Nota clínica guardada en MongoDB.');
                form.reset();
                navigateTo('screen-6');
                document.getElementById('timeline-patient-select').value = patientId;
                await loadPatientTimeline(patientId);
            } catch (error) {
                showFormError(error);
            } finally {
                setFormBusy(form, false);
            }
        }

        // --- PANTALLA 6: CARGAR TIMELINE NOSQL ---
        async function loadPatientTimeline(patientId) {
            const substContainer = document.getElementById('timeline-substances');
            const condContainer = document.getElementById('timeline-conditions');
            const phasesContainer = document.getElementById('timeline-treatment-phases');
            const logsContainer = document.getElementById('timeline-logs-container');
            logsContainer.innerHTML = '<p class="text-xs text-slate-400">Cargando expediente...</p>';
            let record;
            try {
                record = await apiRequest(`/nosql/expedientes/${encodeURIComponent(patientId)}/timeline`);
            } catch (error) {
                substContainer.innerHTML = '';
                condContainer.innerHTML = '';
                phasesContainer.innerHTML = '';
                logsContainer.innerHTML = `<p class="text-xs text-rose-600">${error.message}</p>`;
                return;
            }

            // Sustancias
            const substances = record.antecedentes?.sustancias || [];
            substContainer.innerHTML = substances.map(s => `<span class="bg-teal-50 text-teal-800 border border-teal-200 text-[11px] px-2 py-0.5 rounded-full font-medium">${s}</span>`).join('') || '<span class="text-xs text-slate-400">No capturadas en el expediente</span>';

            // Antecedentes
            const conditions = [record.diagnostico ? `Diagnóstico / tratamiento: ${record.diagnostico}` : null, ...(record.alergias || []).map(item => `Alergia: ${item}`), ...(record.antecedentes?.condiciones || [])].filter(Boolean);
            condContainer.innerHTML = conditions.map(c => `<p><i class="fa-solid fa-angle-right text-teal-600 mr-1"></i>${c}</p>`).join('') || '<p class="text-slate-400">Sin antecedentes</p>';

            // Fases
            const phases = record.antecedentes?.fases || [];
            phasesContainer.innerHTML = phases.map(f => `
                <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                    <p class="font-bold text-slate-800">${f.name}</p>
                    <p class="text-[10px] text-teal-700 font-medium mt-1">${f.status} (${f.progress})</p>
                </div>
            `).join('') || '<p class="text-xs text-slate-400">El plan de fases aún no se ha registrado.</p>';

            // Timeline Logs
            logsContainer.innerHTML = '';

            if((record.timeline || []).length === 0) {
                logsContainer.innerHTML = `<p class="text-xs text-slate-400 italic">No hay bitácoras registradas para este paciente.</p>`;
                return;
            }

            record.timeline.forEach(log => {
                const medications = (log.medicamentos || []).map(m => m.nombre).join(', ') || 'Ninguno';
                const item = document.createElement('div');
                item.className = "relative group";
                item.innerHTML = `
                    <div class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-teal-600 border-4 border-white shadow"></div>
                    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                        <div class="flex justify-between items-center">
                            <span class="text-xs font-bold text-slate-800">${log.camposExtra?.profesional || 'Equipo clínico'}</span>
                            <span class="text-[10px] text-slate-400 font-mono">${new Date(log.fecha).toLocaleString()}</span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <span class="text-xs font-semibold text-slate-600">Nivel Ansiedad:</span>
                            <span class="text-xs font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">${log.nivelAnsiedad} / 10</span>
                        </div>
                        <p class="text-xs text-slate-600"><strong>Notas Terapia:</strong> ${log.notasTerapia || ''}</p>
                        <p class="text-xs text-slate-500"><strong>Medicamentos:</strong> ${medications}</p>
                        <p class="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100"><strong>Crisis / Observación:</strong> ${log.crisis?.descripcion || 'Ninguna.'}</p>
                    </div>
                `;
                logsContainer.appendChild(item);
            });
        }

        // --- PANTALLA 7: TABLA DE PAGOS Y SIMULACIÓN ---
        function renderPaymentsTable() {
            const tbody = document.getElementById('payments-table-body');
            tbody.innerHTML = '';

            let totalRecaudado = 0;
            let totalPendiente = 0;

            mockData.payments.forEach(p => {
                if(p.status === 'Pagado') totalRecaudado += p.amount;
                if(p.status === 'Pendiente') totalPendiente += p.amount;

                const statusBadge = p.status === 'Pagado' 
                    ? `<span class="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">Pagado</span>`
                    : `<span class="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-bold">Pendiente</span>`;

                const tr = document.createElement('tr');
                tr.className = "hover:bg-slate-50 transition";
                tr.innerHTML = `
                    <td class="px-6 py-3 font-mono font-bold text-slate-700">#PAG-${p.id}</td>
                    <td class="px-6 py-3">
                        <div class="font-bold text-slate-800">${p.patientName}</div>
                        <div class="text-[10px] text-slate-400">Tutor: ${p.tutorName}</div>
                    </td>
                    <td class="px-6 py-3 font-bold text-slate-800">$${p.amount.toLocaleString()} MXN</td>
                    <td class="px-6 py-3 text-slate-500">${p.dueDate}</td>
                    <td class="px-6 py-3">${statusBadge}</td>
                    <td class="px-6 py-3 text-right">
                        ${p.status === 'Pendiente' ? `<button onclick="simulatePayment(${p.id})" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold">Registrar Pago</button>` : `<span class="text-slate-400 text-[10px]"><i class="fa-solid fa-check"></i> Conciliado</span>`}
                    </td>
                `;
                tbody.appendChild(tr);
            });

            document.getElementById('kpi-total-revenue').innerText = `$${totalRecaudado.toLocaleString()} MXN`;
            document.getElementById('kpi-pending-revenue').innerText = `$${totalPendiente.toLocaleString()} MXN`;
        }

        function simulatePayment(paymentId) {
            const p = mockData.payments.find(item => item.id === paymentId);
            if(p) {
                p.status = 'Pagado';
                renderPaymentsTable();
                updateChartsData();
                showToast(`Pago #PAG-${paymentId} registrado correctamente.`);
            }
        }

        // --- CHART.JS INICIALIZACIÓN Y UPDATE ---
        function initCharts() {
            if (typeof Chart === 'undefined') return;
            // Ocupación
            const ctx1 = document.getElementById('occupancyChart').getContext('2d');
            chartOccupancy = new Chart(ctx1, {
                type: 'doughnut',
                data: {
                    labels: ['Residencial Intensivo', 'Desintoxicación Médica', 'Ambulatorio'],
                    datasets: [{
                        data: [10, 5, 2],
                        backgroundColor: ['#1e40af', '#0d9488', '#f59e0b'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom' } }
                }
            });

            // Pagos
            const ctx2 = document.getElementById('paymentsChart').getContext('2d');
            chartPayments = new Chart(ctx2, {
                type: 'bar',
                data: {
                    labels: ['Ing. Carlos Mendoza', 'Sra. Beatriz Juárez', 'Lic. Fernando Castro'],
                    datasets: [{
                        label: 'Cuotas Conciliadas ($)',
                        data: [12500, 0, 12500],
                        backgroundColor: '#0d9488'
                    }, {
                        label: 'Cuotas Pendientes ($)',
                        data: [12500, 12500, 0],
                        backgroundColor: '#f59e0b'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom' } },
                    scales: { y: { beginAtZero: true } }
                }
            });
        }

        function updateChartsData() {
            if(chartPayments) {
                // Actualizar aleatoriamente para reflejar los cambios
                chartPayments.data.datasets[0].data = [25000, 0, 12500];
                chartPayments.data.datasets[1].data = [0, 12500, 0];
                chartPayments.update();
            }
        }

        // --- TOAST NOTIFICATION HELPER ---
        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').innerText = message;
            toast.classList.remove('hidden');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3500);
        }
    

    Object.assign(window, {
        autoFillLogin, handleLogin, logout, changeRole, navigateTo,
        toggleMobileSidebar, filterPatientsList, dischargePatient,
        processInternmentTransaction, addMedicationTag, addCustomNoSQLField,
        saveNoSQLLog, loadPatientTimeline, simulatePayment
    });
    void bootDemo();
}
