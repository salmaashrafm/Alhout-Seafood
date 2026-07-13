/**
 * Alhout for Seafood - Admin Dashboard Script
 * Implements: Hash router (#admin), Supabase Auth & Offline master credential logins,
 * Configurable Supabase credentials setup, client-side sorting & filters,
 * lead status toggle updates, and UTF-8 BOM safe CSV exports for Arabic characters.
 */

class AdminPortal {
    constructor() {
        this.isAuthenticated = sessionStorage.getItem('alhout_admin_auth') === 'true';
        this.leads = [];
        this.sortField = 'created_at';
        this.sortAsc = false; // default to newest first
        this.searchQuery = '';
        this.branchFilter = '';
        this.statusFilter = '';
        
        this.init();
    }

    init() {
        // Monitor hash changes
        window.addEventListener('hashchange', () => this.handleNavigation());
        this.handleNavigation();
    }

    handleNavigation() {
        const hash = window.location.hash;
        const mainContent = document.getElementById('main-site-content');
        const adminWrapper = document.getElementById('admin-dashboard-section');
        const mobNavbar = document.querySelector('.mobile-bottom-navbar');

        if (hash === '#admin') {
            // Enter Admin mode
            if (mainContent) mainContent.style.display = 'none';
            if (mobNavbar) mobNavbar.style.display = 'none';
            if (adminWrapper) {
                adminWrapper.style.display = 'block';
                this.renderView();
            }
        } else {
            // Exit Admin mode, return to main site
            if (mainContent) mainContent.style.display = 'block';
            if (mobNavbar && window.innerWidth <= 768) mobNavbar.style.display = 'grid';
            if (adminWrapper) {
                adminWrapper.style.display = 'none';
                adminWrapper.innerHTML = ''; // Clear contents
            }
        }
    }

    renderView() {
        const wrapper = document.getElementById('admin-dashboard-section');
        if (!wrapper) return;

        if (!this.isAuthenticated) {
            this.renderLoginView(wrapper);
        } else {
            this.renderDashboardView(wrapper);
        }
    }

    renderLoginView(container) {
        const savedUrl = localStorage.getItem('supabase_url') || '';
        const savedKey = localStorage.getItem('supabase_key') || '';

        container.innerHTML = `
            <div style="background-color: var(--primary-color); min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px;">
                <div class="admin-login-container">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <span style="width: 60px; height: 60px; background-color: rgba(197, 160, 89, 0.1); color: var(--accent-color); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; border: 1.5px solid var(--border-color); margin-bottom: 15px;">
                            <i class="fa-solid fa-user-shield"></i>
                        </span>
                        <h3 style="font-size: 1.4rem; color: var(--primary-color); font-weight: 800;">بوابة إدارة الحوت</h3>
                        <p style="font-size: 0.8rem; color: #7f8c8d; margin-top: 5px;">Alhout Seafood - Administrative Portal</p>
                    </div>
                    
                    <form id="admin-login-form">
                        <div class="form-group" style="margin-bottom: 18px;">
                            <label class="form-label" for="login-email" style="color: var(--primary-color);">البريد الإلكتروني / Admin Email</label>
                            <input type="email" id="login-email" class="form-control" placeholder="admin@alhoutseafood.com" style="background-color: #f8f9fa; color: var(--text-dark); border-color: rgba(0, 43, 91, 0.15);" required>
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 22px;">
                            <label class="form-label" for="login-pass" style="color: var(--primary-color);">كلمة المرور / Admin Password</label>
                            <input type="password" id="login-pass" class="form-control" placeholder="••••••••" style="background-color: #f8f9fa; color: var(--text-dark); border-color: rgba(0, 43, 91, 0.15);" required>
                            <span class="field-error" id="login-error-msg" style="display: none; margin-top: 8px; color: #e74c3c;">بيانات الدخول غير صحيحة / Incorrect credentials.</span>
                        </div>
                        
                        <button type="submit" class="btn btn-accent btn-full" style="height:52px;">
                            <span>تسجيل الدخول / Secure Sign In</span>
                        </button>
                    </form>
                    
                    <div style="text-align: center; margin-top: 25px;">
                        <a href="#" style="font-size: 0.85rem; font-weight: 700; color: var(--accent-color); text-decoration: none;">
                            <i class="fa-solid fa-arrow-left"></i> العودة للموقع / Back to Site
                        </a>
                    </div>
                </div>

                <!-- Database Setup configurations panel -->
                <div class="admin-setup-panel" style="background-color: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color);">
                    <h4 style="font-weight: 800; margin-bottom: 8px; color: var(--accent-color);"><i class="fa-solid fa-database"></i> Supabase Config</h4>
                    <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 20px;">Connect the website directly to Lovable Cloud (Supabase) database table 'website_leads'. Leave blank to use offline browser database.</p>
                    
                    <div class="form-group" style="margin-bottom: 12px;">
                        <label class="form-label" for="setup-url">Supabase Project URL</label>
                        <input type="text" id="setup-url" class="form-control" placeholder="https://xxxx.supabase.co" value="${savedUrl}">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 18px;">
                        <label class="form-label" for="setup-key">Supabase Anon API Key</label>
                        <input type="password" id="setup-key" class="form-control" placeholder="eyJhbGci..." value="${savedKey}">
                    </div>
                    
                    <button id="save-setup-btn" class="btn btn-secondary btn-full" style="padding: 10px 18px; font-size: 0.8rem; height: auto; border-color: var(--accent-color); color: var(--accent-color);">
                        <i class="fa-solid fa-save"></i> Save Database configuration
                    </button>
                    <div id="setup-save-success" style="display:none; color: #2ecc71; font-size: 0.75rem; font-weight: bold; margin-top: 8px; text-align: center;">Credentials saved! Reloading...</div>
                </div>
            </div>
        `;

        // Database settings save click
        document.getElementById('save-setup-btn').addEventListener('click', () => {
            const url = document.getElementById('setup-url').value.trim();
            const key = document.getElementById('setup-key').value.trim();

            localStorage.setItem('supabase_url', url);
            localStorage.setItem('supabase_key', key);

            const success = document.getElementById('setup-save-success');
            success.style.display = 'block';
            setTimeout(() => {
                success.style.display = 'none';
                window.location.reload();
            }, 1000);
        });

        // Form Login submit handler
        const form = document.getElementById('admin-login-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email');
            const passInput = document.getElementById('login-pass');
            const errMsg = document.getElementById('login-error-msg');
            errMsg.style.display = 'none';

            const email = emailInput.value.trim();
            const password = passInput.value;

            // Attempt Auth sign in if Supabase is active
            if (window.App && window.App.db) {
                try {
                    const { data, error } = await window.App.db.auth.signInWithPassword({
                        email: email,
                        password: password
                    });
                    if (error) throw error;
                    
                    this.isAuthenticated = true;
                    sessionStorage.setItem('alhout_admin_auth', 'true');
                    this.renderView();
                    return;
                } catch (err) {
                    console.warn("Supabase auth unsuccessful, checking offline credentials:", err.message);
                }
            }

            // Offline Credentials Fallback
            if (email === 'admin@alhoutseafood.com' && password === 'AlHoutSeafood2026!') {
                this.isAuthenticated = true;
                sessionStorage.setItem('alhout_admin_auth', 'true');
                this.renderView();
            } else {
                errMsg.style.display = 'block';
                passInput.classList.add('invalid');
                passInput.value = '';
            }
        });
    }

    renderDashboardView(container) {
        container.innerHTML = `
            <div style="background-color: var(--primary-color); min-height: 100vh; padding: 50px 0;">
                <div class="container">
                    <div class="admin-dashboard-container">
                        <div class="admin-header">
                            <div>
                                <h2 style="margin:0; font-weight:800; font-size:1.6rem; color:var(--accent-color);">لوحة إدارة حجوزات مطعم الحوت</h2>
                                <p style="font-size:0.8rem; color:rgba(255,255,255,0.7); margin-top:4px;">Alhout Seafood - Booking Leads Administration Table</p>
                            </div>
                            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                                <button id="export-csv-btn" class="btn btn-accent" style="padding: 10px 18px; font-size: 0.85rem; height: auto;">
                                    <i class="fa-solid fa-file-csv"></i> تصدير البيانات / Export CSV
                                </button>
                                <button id="admin-logout-btn" class="btn btn-secondary" style="padding: 10px 18px; font-size: 0.85rem; border-color: rgba(255,255,255,0.3); color: white; height: auto;">
                                    <i class="fa-solid fa-right-from-bracket"></i> خروج / Logout
                                </button>
                            </div>
                        </div>

                        <!-- Filters panel -->
                        <div class="admin-filters">
                            <div class="form-group" style="margin-bottom:0;">
                                <label class="form-label" for="search-filter" style="color:var(--accent-color); font-size:0.75rem;">بحث / Search</label>
                                <input type="text" id="search-filter" class="form-control" placeholder="الاسم، الهاتف..." style="background-color: var(--primary-color); color: white; border-color: rgba(255,255,255,0.15);">
                            </div>
                            <div class="form-group" style="margin-bottom:0;">
                                <label class="form-label" for="branch-filter" style="color:var(--accent-color); font-size:0.75rem;">الفرع / Branch</label>
                                <select id="branch-filter" class="form-control" style="background-color: var(--primary-color); color: white; border-color: rgba(255,255,255,0.15); font-weight:600;">
                                    <option value="">-- الكل / All --</option>
                                    <option value="Riyadh - Olaya">الرياض / Riyadh</option>
                                    <option value="Jeddah - Corniche">جدة / Jeddah</option>
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom:0;">
                                <label class="form-label" for="status-filter" style="color:var(--accent-color); font-size:0.75rem;">الحالة / Status</label>
                                <select id="status-filter" class="form-control" style="background-color: var(--primary-color); color: white; border-color: rgba(255,255,255,0.15); font-weight:600;">
                                    <option value="">-- الكل / All --</option>
                                    <option value="New">جديد / New</option>
                                    <option value="Contacted">تم التواصل / Contacted</option>
                                    <option value="Won">مؤكد / Won</option>
                                    <option value="Lost">ملغي / Lost</option>
                                </select>
                            </div>
                        </div>

                        <!-- Data Table -->
                        <div class="table-responsive">
                            <table class="admin-table" id="leads-table">
                                <thead>
                                    <tr>
                                        <th data-field="name">الاسم / Guest Name <span class="sort-icon"></span></th>
                                        <th data-field="phone">الهاتف / Mobile <span class="sort-icon"></span></th>
                                        <th data-field="branch">الفرع / Branch <span class="sort-icon"></span></th>
                                        <th data-field="city_area">المنطقة / City Area <span class="sort-icon"></span></th>
                                        <th data-field="preferred_date">تاريخ الحجز / Booking Date <span class="sort-icon"></span></th>
                                        <th data-field="status">الحالة / Status <span class="sort-icon"></span></th>
                                        <th data-field="created_at">التقديم / Submitted <span class="sort-icon"></span></th>
                                    </tr>
                                </thead>
                                <tbody id="leads-table-body">
                                    <tr>
                                        <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                                            <i class="fa-solid fa-spinner fa-spin"></i> جاري تحميل الحجوزات... / Loading...
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Event hooks
        document.getElementById('admin-logout-btn').addEventListener('click', () => {
            this.isAuthenticated = false;
            sessionStorage.removeItem('alhout_admin_auth');
            window.location.hash = '';
        });

        document.getElementById('export-csv-btn').addEventListener('click', () => this.exportToCSV());

        const searchFilter = document.getElementById('search-filter');
        const branchFilter = document.getElementById('branch-filter');
        const statusFilter = document.getElementById('status-filter');

        const triggerFilter = () => {
            this.searchQuery = searchFilter.value.trim().toLowerCase();
            this.branchFilter = branchFilter.value;
            this.statusFilter = statusFilter.value;
            this.applyFiltersAndRenderRows();
        };

        searchFilter.addEventListener('input', triggerFilter);
        branchFilter.addEventListener('change', triggerFilter);
        statusFilter.addEventListener('change', triggerFilter);

        // Header column sorts
        const headers = document.querySelectorAll('#leads-table th');
        headers.forEach(th => {
            th.addEventListener('click', () => {
                const field = th.getAttribute('data-field');
                if (this.sortField === field) {
                    this.sortAsc = !this.sortAsc;
                } else {
                    this.sortField = field;
                    this.sortAsc = true;
                }

                // Update styling sort indicators
                headers.forEach(h => h.classList.remove('sort-asc', 'sort-desc'));
                th.classList.add(this.sortAsc ? 'sort-asc' : 'sort-desc');

                this.sortDataAndRender();
            });
        });

        // Load data rows
        this.fetchLeads();
    }

    async fetchLeads() {
        // Clear cached leads
        this.leads = [];

        // Attempt Supabase Fetch
        if (window.App && window.App.db) {
            try {
                const { data, error } = await window.App.db
                    .from('website_leads')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                this.leads = data || [];
                console.log("Fetched leads from Supabase Cloud successfully.");
            } catch (err) {
                console.warn("Supabase fetch failed, falling back to local storage:", err.message);
            }
        }

        // Offline Fallback or Local cache merger
        const offlineLeads = JSON.parse(localStorage.getItem('website_leads') || '[]');
        
        // Merge without duplicates based on ID
        const leadMap = {};
        this.leads.forEach(l => { leadMap[l.id] = l; });
        offlineLeads.forEach(l => {
            if (!leadMap[l.id]) {
                leadMap[l.id] = l;
            }
        });
        
        this.leads = Object.values(leadMap);
        this.sortDataAndRender();
    }

    sortDataAndRender() {
        this.leads.sort((a, b) => {
            let valA = a[this.sortField] || '';
            let valB = b[this.sortField] || '';

            if (typeof valA === 'string') valA = valA.toLowerCase();
            if (typeof valB === 'string') valB = valB.toLowerCase();

            if (valA < valB) return this.sortAsc ? -1 : 1;
            if (valA > valB) return this.sortAsc ? 1 : -1;
            return 0;
        });

        this.applyFiltersAndRenderRows();
    }

    applyFiltersAndRenderRows() {
        const tbody = document.getElementById('leads-table-body');
        if (!tbody) return;

        const filtered = this.leads.filter(lead => {
            const matchesSearch = !this.searchQuery || 
                (lead.name && lead.name.toLowerCase().includes(this.searchQuery)) ||
                (lead.phone && lead.phone.includes(this.searchQuery)) ||
                (lead.city_area && lead.city_area.toLowerCase().includes(this.searchQuery)) ||
                (lead.email && lead.email.toLowerCase().includes(this.searchQuery));

            const matchesBranch = !this.branchFilter || lead.branch === this.branchFilter;
            const matchesStatus = !this.statusFilter || lead.status === this.statusFilter;

            return matchesSearch && matchesBranch && matchesStatus;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fa-solid fa-circle-info"></i> لا توجد سجلات مطابقة للبحث / No records found.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = '';
        filtered.forEach(lead => {
            const tr = document.createElement('tr');
            
            // Format dates
            const dateObj = new Date(lead.preferred_date);
            const formattedDate = dateObj.toLocaleString('en-US', { hour12: true });
            
            const submitObj = new Date(lead.created_at);
            const formattedSubmit = submitObj.toLocaleString('en-US', { hour12: true });

            tr.innerHTML = `
                <td><strong>${lead.name}</strong></td>
                <td><a href="tel:${lead.phone}" style="color:var(--accent-color); text-decoration:none; font-weight:700;">${lead.phone}</a></td>
                <td>${lead.branch}</td>
                <td>${lead.city_area}</td>
                <td>${formattedDate}</td>
                <td>
                    <select class="form-control admin-status-dropdown" data-id="${lead.id}">
                        <option value="New" ${lead.status === 'New' ? 'selected' : ''}>جديد / New</option>
                        <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>تم التواصل / Contacted</option>
                        <option value="Won" ${lead.status === 'Won' ? 'selected' : ''}>مؤكد / Won</option>
                        <option value="Lost" ${lead.status === 'Lost' ? 'selected' : ''}>ملغي / Lost</option>
                    </select>
                </td>
                <td style="font-size:0.75rem; color:var(--text-muted);">${formattedSubmit}</td>
            `;

            // Status dropdown change hook
            const dropdown = tr.querySelector('.admin-status-dropdown');
            dropdown.addEventListener('change', (e) => {
                this.updateLeadStatus(lead.id, e.target.value);
            });

            tbody.appendChild(tr);
        });
    }

    async updateLeadStatus(leadId, newStatus) {
        // 1. Update in memory
        const leadIndex = this.leads.findIndex(l => l.id === leadId);
        if (leadIndex !== -1) {
            this.leads[leadIndex].status = newStatus;
        }

        // 2. Update Offline Cache
        const offlineLeads = JSON.parse(localStorage.getItem('website_leads') || '[]');
        const offlineIndex = offlineLeads.findIndex(l => l.id === leadId);
        if (offlineIndex !== -1) {
            offlineLeads[offlineIndex].status = newStatus;
            localStorage.setItem('website_leads', JSON.stringify(offlineLeads));
        }

        // 3. Sync to Supabase Cloud if configured
        if (window.App && window.App.db) {
            try {
                const { data, error } = await window.App.db
                    .from('website_leads')
                    .update({ status: newStatus })
                    .eq('id', leadId);

                if (error) throw error;
                console.log(`Updated status to '${newStatus}' in Supabase Cloud.`);
            } catch (err) {
                console.error("Supabase status update failed:", err.message);
            }
        }

        this.applyFiltersAndRenderRows();
    }

    // Exports lead table datasets to CSV. Prefixes UTF-8 BOM to prevent Arabic corruption.
    exportToCSV() {
        if (this.leads.length === 0) return;

        const headers = ["ID", "Full Name", "Phone", "Email", "Branch", "City Area", "Booking Date", "Status", "Submitted At"];
        const rows = this.leads.map(l => [
            l.id,
            l.name || '',
            l.phone || '',
            l.email || '',
            l.branch || '',
            l.city_area || '',
            l.preferred_date || '',
            l.status || '',
            l.created_at || ''
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
        ].join('\n');

        // Prefix file with UTF-8 BOM (\uFEFF) to guarantee MS Excel renders Arabic characters correctly
        const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `alhout_seafood_leads_${Date.now()}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }
}

// Initial portal setup once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.AdminPortalInstance = new AdminPortal();
});
