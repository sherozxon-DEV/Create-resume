// ===== STATE =====
let state = {
    template: 'classic',
    photo: '',
    skills: [],
    experience: [],
    education: [],
    languages: [],
    references: [],
    zoomLevel: 0.85
};

let expCount = 0, eduCount = 0, langCount = 0, refCount = 0;

// ===== MOBILE TAB SWITCH =====
function switchMobileTab(tab) {
    const formPanel = document.getElementById('formPanel');
    const previewPanel = document.getElementById('previewPanel');
    const tabs = document.querySelectorAll('.mobile-tab');

    if (tab === 'form') {
        formPanel.classList.add('mobile-active');
        previewPanel.classList.remove('mobile-active');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        previewPanel.classList.add('mobile-active');
        formPanel.classList.remove('mobile-active');
        tabs[1].classList.add('active');
        tabs[0].classList.remove('active');
        autoZoomForScreen();
        updatePreview();
    }
}

function autoZoomForScreen() {
    const w = window.innerWidth;
    if (w <= 430) setZoom(0.38);
    else if (w <= 600) setZoom(0.46);
    else if (w <= 768) setZoom(0.56);
    else if (w <= 900) setZoom(0.65);
    else setZoom(0.85);
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
        // desktop: ensure both visible
        document.getElementById('formPanel').style.display = '';
        document.getElementById('previewPanel').style.display = '';
        setZoom(0.85);
    } else {
        autoZoomForScreen();
    }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    autoZoomForScreen();
    addExperience();
    addEducation();
    addLanguage();
    updatePreview();
});

// ===== TEMPLATE =====
function setTemplate(name) {
    state.template = name;
    // Sync all template buttons (desktop header + mobile row)
    document.querySelectorAll('.btn-template').forEach(b => b.classList.remove('active'));
    ['btn-' + name, 'm-btn-' + name].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('active');
    });
    document.querySelectorAll('.tpl').forEach(t => t.style.display = 'none');
    const map = { classic: 'tplClassic', modern: 'tplModern', elegant: 'tplElegant' };
    document.getElementById(map[name]).style.display = '';
    updatePreview();
}

// ===== ZOOM =====
function adjustZoom(delta) {
    setZoom(Math.max(0.4, Math.min(1.2, state.zoomLevel + delta)));
}

function setZoom(level) {
    state.zoomLevel = level;
    document.getElementById('previewScaleWrapper').style.transform = `scale(${level})`;
    document.getElementById('zoomLevel').textContent = Math.round(level * 100) + '%';
}

// ===== PHOTO =====
function handlePhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        state.photo = e.target.result;
        document.getElementById('photoPreview').src = state.photo;
        document.getElementById('photoPreview').style.display = 'block';
        document.getElementById('photoPlaceholder').style.display = 'none';
        updatePreview();
    };
    reader.readAsDataURL(file);
}

// ===== SKILLS =====
function addSkill(event) {
    if (event.key !== 'Enter') return;
    const input = document.getElementById('skillInput');
    const val = input.value.trim();
    if (!val) return;
    state.skills.push(val);
    renderSkillTags();
    input.value = '';
    updatePreview();
}

function removeSkill(index) {
    state.skills.splice(index, 1);
    renderSkillTags();
    updatePreview();
}

function renderSkillTags() {
    const container = document.getElementById('skillsList');
    container.innerHTML = state.skills.map((s, i) =>
        `<div class="skill-tag">${s}<span class="remove-skill" onclick="removeSkill(${i})">×</span></div>`
    ).join('');
}

// ===== EXPERIENCE =====
function addExperience() {
    const id = ++expCount;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = 'exp-' + id;
    div.innerHTML = `
    <button class="remove-btn" onclick="removeItem('exp-${id}', 'experience', ${id})">×</button>
    <div class="form-grid">
      <div class="form-group full"><label>Kompaniya nomi</label>
        <input type="text" id="exp-company-${id}" placeholder="BrightLine Consulting" oninput="updatePreview()"></div>
      <div class="form-group full"><label>Lavozim</label>
        <input type="text" id="exp-position-${id}" placeholder="Executive Assistant" oninput="updatePreview()"></div>
      <div class="form-group"><label>Boshlanish</label>
        <input type="text" id="exp-start-${id}" placeholder="Mar 2019" oninput="updatePreview()"></div>
      <div class="form-group"><label>Tugash</label>
        <input type="text" id="exp-end-${id}" placeholder="Present" oninput="updatePreview()"></div>
      <div class="form-group"><label>Shahar</label>
        <input type="text" id="exp-location-${id}" placeholder="New York, NY" oninput="updatePreview()"></div>
    </div>
    <div class="form-group" style="margin-top:8px"><label>Tavsif (har bir qatorni - bilan boshlang)</label>
      <textarea id="exp-desc-${id}" rows="3" placeholder="- Vazifalar va yutuqlar" oninput="updatePreview()"></textarea></div>
  `;
    document.getElementById('experienceList').appendChild(div);
    state.experience.push(id);
}

// ===== EDUCATION =====
function addEducation() {
    const id = ++eduCount;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = 'edu-' + id;
    div.innerHTML = `
    <button class="remove-btn" onclick="removeItem('edu-${id}', 'education', ${id})">×</button>
    <div class="form-grid">
      <div class="form-group full"><label>Daraja / Yo'nalish</label>
        <input type="text" id="edu-degree-${id}" placeholder="Bakalavr - Biznes boshqaruvi" oninput="updatePreview()"></div>
      <div class="form-group full"><label>Muassasa nomi</label>
        <input type="text" id="edu-school-${id}" placeholder="Toshkent Davlat Universiteti" oninput="updatePreview()"></div>
      <div class="form-group"><label>Boshlanish</label>
        <input type="text" id="edu-start-${id}" placeholder="2018" oninput="updatePreview()"></div>
      <div class="form-group"><label>Tugash</label>
        <input type="text" id="edu-end-${id}" placeholder="2022" oninput="updatePreview()"></div>
      <div class="form-group"><label>Shahar</label>
        <input type="text" id="edu-location-${id}" placeholder="Toshkent" oninput="updatePreview()"></div>
    </div>
  `;
    document.getElementById('educationList').appendChild(div);
    state.education.push(id);
}

// ===== LANGUAGES =====
function addLanguage() {
    const id = ++langCount;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = 'lang-' + id;
    div.innerHTML = `
    <button class="remove-btn" onclick="removeItem('lang-${id}', 'languages', ${id})">×</button>
    <div class="form-grid">
      <div class="form-group"><label>Til</label>
        <input type="text" id="lang-name-${id}" placeholder="O'zbek" oninput="updatePreview()"></div>
      <div class="form-group"><label>Daraja</label>
        <select id="lang-level-${id}" onchange="updatePreview()">
          <option>Native</option>
          <option>Fluent</option>
          <option>Advanced</option>
          <option>Intermediate</option>
          <option>Basic</option>
        </select></div>
    </div>
  `;
    document.getElementById('languageList').appendChild(div);
    state.languages.push(id);
}

// ===== REFERENCES =====
function addReference() {
    const id = ++refCount;
    const div = document.createElement('div');
    div.className = 'dynamic-item';
    div.id = 'ref-' + id;
    div.innerHTML = `
    <button class="remove-btn" onclick="removeItem('ref-${id}', 'references', ${id})">×</button>
    <div class="form-grid">
      <div class="form-group full"><label>Ism Familiya</label>
        <input type="text" id="ref-name-${id}" placeholder="Jasur Karimov" oninput="updatePreview()"></div>
      <div class="form-group full"><label>Lavozim / Kompaniya</label>
        <input type="text" id="ref-role-${id}" placeholder="Direktor, Acme Corp" oninput="updatePreview()"></div>
      <div class="form-group"><label>Email</label>
        <input type="text" id="ref-email-${id}" placeholder="email@example.com" oninput="updatePreview()"></div>
      <div class="form-group"><label>Telefon</label>
        <input type="text" id="ref-phone-${id}" placeholder="+998 90 000 00 00" oninput="updatePreview()"></div>
    </div>
  `;
    document.getElementById('referenceList').appendChild(div);
    state.references.push(id);
}

// ===== REMOVE =====
function removeItem(elemId, stateKey, id) {
    document.getElementById(elemId).remove();
    state[stateKey] = state[stateKey].filter(i => i !== id);
    updatePreview();
}

// ===== HELPERS =====
function v(id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; }

function descToList(text) {
    if (!text) return '';
    const lines = text.split('\n').map(l => l.replace(/^[-•]\s*/, '').trim()).filter(Boolean);
    return `<ul class="exp-desc-list">${lines.map(l => `<li>${l}</li>`).join('')}</ul>`;
}

// ===== UPDATE PREVIEW =====
function updatePreview() {
    const name = v('fullName') || 'ISMINGIZ FAMILIYANGIZ';
    const title = v('jobTitle') || 'Kasb / Lavozim';
    const email = v('email');
    const phone = v('phone');
    const location = v('location');
    const website = v('website');
    const summary = v('summary');

    const contactParts = [location, phone, email, website].filter(Boolean);

    if (state.template === 'classic') renderClassic(name, title, email, phone, location, website, summary, contactParts);
    else if (state.template === 'modern') renderModern(name, title, email, phone, location, website, summary, contactParts);
    else if (state.template === 'elegant') renderElegant(name, title, email, phone, location, website, summary, contactParts);
}

// ===== CLASSIC =====
function renderClassic(name, title, email, phone, location, website, summary, contactParts) {
    document.getElementById('cl-name').textContent = name.toUpperCase();
    document.getElementById('cl-title').textContent = title;
    document.getElementById('cl-contact-line').textContent = contactParts.join('  •  ');

    const sumSec = document.getElementById('cl-summary-section');
    if (summary) {
        sumSec.style.display = '';
        document.getElementById('cl-summary').textContent = summary;
    } else sumSec.style.display = 'none';

    const expHtml = state.experience.map(id => {
        const company = v(`exp-company-${id}`);
        const position = v(`exp-position-${id}`);
        const start = v(`exp-start-${id}`);
        const end = v(`exp-end-${id}`);
        const loc = v(`exp-location-${id}`);
        const desc = v(`exp-desc-${id}`);
        if (!company && !position) return '';
        const date = [start, end].filter(Boolean).join(' — ');
        return `<div class="cl-exp-item">
      <div class="cl-exp-header">
        <span class="cl-exp-company">${company || ''}</span>
        <span class="cl-exp-date">${date}${loc ? ' | ' + loc : ''}</span>
      </div>
      <div class="cl-exp-position">${position || ''}</div>
      <div class="cl-exp-desc">${descToList(desc)}</div>
    </div>`;
    }).join('');
    const expSec = document.getElementById('cl-exp-section');
    document.getElementById('cl-experience').innerHTML = expHtml;
    expSec.style.display = expHtml.trim() ? '' : 'none';

    const eduHtml = state.education.map(id => {
        const degree = v(`edu-degree-${id}`);
        const school = v(`edu-school-${id}`);
        const start = v(`edu-start-${id}`);
        const end = v(`edu-end-${id}`);
        const loc = v(`edu-location-${id}`);
        if (!degree && !school) return '';
        const date = [start, end].filter(Boolean).join(' – ');
        return `<div class="cl-edu-item">
      <div style="display:flex;justify-content:space-between">
        <span class="cl-edu-degree">${degree || ''}</span>
        <span class="cl-edu-date">${date}</span>
      </div>
      <div class="cl-edu-school">${school || ''}${loc ? ', ' + loc : ''}</div>
    </div>`;
    }).join('');
    const eduSec = document.getElementById('cl-edu-section');
    document.getElementById('cl-education').innerHTML = eduHtml;
    eduSec.style.display = eduHtml.trim() ? '' : 'none';

    const skillsSec = document.getElementById('cl-skills-section');
    if (state.skills.length) {
        skillsSec.style.display = '';
        document.getElementById('cl-skills').textContent = state.skills.join('  •  ');
    } else skillsSec.style.display = 'none';

    const langHtml = state.languages.map(id => {
        const langName = v(`lang-name-${id}`);
        const level = document.getElementById(`lang-level-${id}`)?.value || '';
        if (!langName) return '';
        return `<div class="cl-lang-item"><span class="cl-lang-name">${langName}</span> <span class="cl-lang-level">(${level})</span></div>`;
    }).join('');
    const langSec = document.getElementById('cl-lang-section');
    document.getElementById('cl-languages').innerHTML = `<div class="cl-lang-grid">${langHtml}</div>`;
    langSec.style.display = langHtml.trim() ? '' : 'none';

    const refHtml = state.references.map(id => {
        const rName = v(`ref-name-${id}`);
        const role = v(`ref-role-${id}`);
        const rEmail = v(`ref-email-${id}`);
        const rPhone = v(`ref-phone-${id}`);
        if (!rName) return '';
        return `<div class="cl-ref-item">
      <div class="cl-ref-name">${rName}</div>
      <div class="cl-ref-role">${role || ''}</div>
      <div class="cl-ref-contact">${[rEmail, rPhone].filter(Boolean).join('  •  ')}</div>
    </div>`;
    }).join('');
    const refSec = document.getElementById('cl-ref-section');
    document.getElementById('cl-references').innerHTML = `<div class="cl-ref-grid">${refHtml}</div>`;
    refSec.style.display = refHtml.trim() ? '' : 'none';
}

// ===== MODERN =====
function renderModern(name, title, email, phone, location, website, summary, contactParts) {
    document.getElementById('mo-name').textContent = name;
    document.getElementById('mo-title-tag').textContent = title;

    if (state.photo) {
        const img = document.getElementById('mo-photo');
        img.src = state.photo;
        img.style.cssText = 'display:block;width:90px;height:90px;border-radius:50%;object-fit:cover;';
        document.getElementById('mo-photo-placeholder').style.display = 'none';
    } else {
        document.getElementById('mo-photo').style.display = 'none';
        document.getElementById('mo-photo-placeholder').style.display = '';
    }

    const contacts = [];
    if (location) contacts.push(`📍 ${location}`);
    if (phone) contacts.push(`📞 ${phone}`);
    if (email) contacts.push(`✉️ ${email}`);
    if (website) contacts.push(`🌐 ${website}`);
    document.getElementById('mo-contacts').innerHTML = contacts.map(c => `<div class="mo-contact-item">${c}</div>`).join('');

    const skillsLabel = document.getElementById('mo-skills-label');
    const moSkills = document.getElementById('mo-skills');
    if (state.skills.length) {
        skillsLabel.style.display = '';
        moSkills.innerHTML = state.skills.map(s =>
            `<div class="mo-skill-item"><div class="mo-skill-name">${s}</div><div class="mo-skill-bar"><div class="mo-skill-fill" style="width:80%"></div></div></div>`
        ).join('');
    } else { skillsLabel.style.display = 'none'; moSkills.innerHTML = ''; }

    const langLabel = document.getElementById('mo-lang-label');
    const moLangs = document.getElementById('mo-languages');
    const langHtml = state.languages.map(id => {
        const langName = v(`lang-name-${id}`);
        const level = document.getElementById(`lang-level-${id}`)?.value || '';
        if (!langName) return '';
        return `<div class="mo-lang-item"><span>${langName}</span><span>${level}</span></div>`;
    }).join('');
    if (langHtml.trim()) { langLabel.style.display = ''; moLangs.innerHTML = langHtml; }
    else { langLabel.style.display = 'none'; moLangs.innerHTML = ''; }

    document.getElementById('mo-summary').textContent = summary || '';

    const expHtml = state.experience.map(id => {
        const company = v(`exp-company-${id}`);
        const position = v(`exp-position-${id}`);
        const start = v(`exp-start-${id}`);
        const end = v(`exp-end-${id}`);
        const loc = v(`exp-location-${id}`);
        const desc = v(`exp-desc-${id}`);
        if (!company && !position) return '';
        const date = [start, end].filter(Boolean).join(' – ');
        return `<div class="mo-exp-item">
      <div class="mo-exp-header">
        <span class="mo-exp-company">${company || ''}</span>
        <span class="mo-exp-location">${loc || ''}</span>
      </div>
      <div class="mo-exp-position">${position || ''}</div>
      <div class="mo-exp-date">${date}</div>
      <div class="mo-exp-desc">${descToList(desc)}</div>
    </div>`;
    }).join('');
    const expSec = document.getElementById('mo-exp-section');
    document.getElementById('mo-experience').innerHTML = expHtml;
    expSec.style.display = expHtml.trim() ? '' : 'none';

    const eduHtml = state.education.map(id => {
        const degree = v(`edu-degree-${id}`);
        const school = v(`edu-school-${id}`);
        const start = v(`edu-start-${id}`);
        const end = v(`edu-end-${id}`);
        const loc = v(`edu-location-${id}`);
        if (!degree && !school) return '';
        const date = [start, end].filter(Boolean).join(' – ');
        return `<div class="mo-edu-item">
      <div class="mo-edu-degree">${degree || ''}</div>
      <div class="mo-edu-school">${school || ''}${loc ? ' | ' + loc : ''}</div>
      <div class="mo-edu-date">${date}</div>
    </div>`;
    }).join('');
    const eduSec = document.getElementById('mo-edu-section');
    document.getElementById('mo-education').innerHTML = eduHtml;
    eduSec.style.display = eduHtml.trim() ? '' : 'none';

    const refHtml = state.references.map(id => {
        const rName = v(`ref-name-${id}`);
        const role = v(`ref-role-${id}`);
        const rEmail = v(`ref-email-${id}`);
        const rPhone = v(`ref-phone-${id}`);
        if (!rName) return '';
        return `<div class="mo-ref-item">
      <div class="mo-ref-name">${rName}</div>
      <div class="mo-ref-role">${role || ''}</div>
      <div class="mo-ref-contact">${[rEmail, rPhone].filter(Boolean).join('  •  ')}</div>
    </div>`;
    }).join('');
    const refSec = document.getElementById('mo-ref-section');
    document.getElementById('mo-references').innerHTML = `<div class="mo-ref-grid">${refHtml}</div>`;
    refSec.style.display = refHtml.trim() ? '' : 'none';
}

// ===== ELEGANT =====
function renderElegant(name, title, email, phone, location, website, summary, contactParts) {
    document.getElementById('el-name').textContent = name;
    document.getElementById('el-title').textContent = title;

    if (state.photo) {
        const img = document.getElementById('el-photo');
        img.src = state.photo;
        img.style.display = 'block';
        document.getElementById('el-photo-placeholder').style.display = 'none';
    } else {
        document.getElementById('el-photo').style.display = 'none';
        document.getElementById('el-photo-placeholder').style.display = '';
    }

    document.getElementById('el-summary').textContent = summary || '';

    const contacts = [];
    if (location) contacts.push(`📍 ${location}`);
    if (phone) contacts.push(`📞 ${phone}`);
    if (email) contacts.push(`✉️ ${email}`);
    if (website) contacts.push(`🌐 ${website}`);
    document.getElementById('el-contacts').innerHTML = contacts.map(c => `<div class="el-contact-item">${c}</div>`).join('');

    const skillsSec = document.getElementById('el-skills-section');
    if (state.skills.length) {
        skillsSec.style.display = '';
        document.getElementById('el-skills').innerHTML = state.skills.map(s =>
            `<div class="el-skill-item"><span>${s}</span><span class="el-skill-level">Expert</span></div>`
        ).join('');
    } else skillsSec.style.display = 'none';

    const langHtml = state.languages.map(id => {
        const langName = v(`lang-name-${id}`);
        const level = document.getElementById(`lang-level-${id}`)?.value || '';
        if (!langName) return '';
        return `<div class="el-lang-item"><span>${langName}</span><span class="el-lang-level">${level}</span></div>`;
    }).join('');
    const coursesSec = document.getElementById('el-courses-section');
    if (langHtml.trim()) { coursesSec.style.display = ''; document.getElementById('el-languages').innerHTML = langHtml; }
    else coursesSec.style.display = 'none';

    const expHtml = state.experience.map(id => {
        const company = v(`exp-company-${id}`);
        const position = v(`exp-position-${id}`);
        const start = v(`exp-start-${id}`);
        const end = v(`exp-end-${id}`);
        const loc = v(`exp-location-${id}`);
        const desc = v(`exp-desc-${id}`);
        if (!company && !position) return '';
        const date = [start, end].filter(Boolean).join(' – ') + (loc ? ' | ' + loc : '');
        return `<div class="el-exp-item">
      <div class="el-exp-header">
        <span class="el-exp-company">${company || ''}</span>
        <span class="el-exp-date">${date}</span>
      </div>
      <div class="el-exp-position">${position || ''}</div>
      <div class="el-exp-desc">${descToList(desc)}</div>
    </div>`;
    }).join('');
    const expSec = document.getElementById('el-exp-section');
    document.getElementById('el-experience').innerHTML = expHtml;
    expSec.style.display = expHtml.trim() ? '' : 'none';

    const eduHtml = state.education.map(id => {
        const degree = v(`edu-degree-${id}`);
        const school = v(`edu-school-${id}`);
        const start = v(`edu-start-${id}`);
        const end = v(`edu-end-${id}`);
        const loc = v(`edu-location-${id}`);
        if (!degree && !school) return '';
        const date = [start, end].filter(Boolean).join(' – ');
        return `<div class="el-edu-item">
      <div class="el-edu-degree">${degree || ''}</div>
      <div class="el-edu-school">${school || ''}${loc ? ', ' + loc : ''}</div>
      <div class="el-edu-date">${date}</div>
    </div>`;
    }).join('');
    const eduSec = document.getElementById('el-edu-section');
    document.getElementById('el-education').innerHTML = eduHtml;
    eduSec.style.display = eduHtml.trim() ? '' : 'none';

    const refHtml = state.references.map(id => {
        const rName = v(`ref-name-${id}`);
        const role = v(`ref-role-${id}`);
        const rEmail = v(`ref-email-${id}`);
        const rPhone = v(`ref-phone-${id}`);
        if (!rName) return '';
        return `<div class="el-ref-item">
      <div class="el-ref-name">${rName}</div>
      <div class="el-ref-role">${role || ''}</div>
      <div class="el-ref-contact">${[rEmail, rPhone].filter(Boolean).join('  •  ')}</div>
    </div>`;
    }).join('');
    const refSec = document.getElementById('el-ref-section');
    document.getElementById('el-references').innerHTML = refHtml;
    refSec.style.display = refHtml.trim() ? '' : 'none';
}

// ===== PRINT =====
function printResume() {
    window.print();
}