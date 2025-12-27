document.addEventListener('DOMContentLoaded', () => {
    
    // --- UTILS ---
    const getElement = (id) => document.getElementById(id);
    const getElements = (selector) => document.querySelectorAll(selector);

    // --- MAPPING INPUTS TO PREVIEW ---
    // Simple 1-to-1 mappings
    const simpleMappings = [
        { input: 'fullName', preview: 'preview-fullName' },
        { input: 'jobTitle', preview: 'preview-jobTitle' },
        { input: 'email', preview: 'preview-email' },
        { input: 'phone', preview: 'preview-phone' },
        { input: 'location', preview: 'preview-location' },
        { input: 'website', preview: 'preview-website' },
        { input: 'summary', preview: 'preview-summary' },
    ];

    // Initialize listeners for simple inputs
    simpleMappings.forEach(mapping => {
        const inputEl = getElement(mapping.input);
        const previewEl = getElement(mapping.preview);
        
        if (inputEl && previewEl) {
            inputEl.addEventListener('input', (e) => {
                previewEl.textContent = e.target.value || previewEl.getAttribute('data-placeholder') || '';
                // Optional: Hide element if empty? For now keep space.
            });
        }
    });

    // Special Case: Skills (Comma separated to tags)
    const skillsInput = getElement('skills');
    const skillsPreview = getElement('preview-skills');
    
    if (skillsInput && skillsPreview) {
        skillsInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (!val.trim()) {
                skillsPreview.innerHTML = '';
                return;
            }
            const skills = val.split(',').map(s => s.trim()).filter(s => s);
            
            skillsPreview.innerHTML = skills.map(skill => `<span>${skill}</span>`).join('');
        });
    }

    // --- DYNAMIC SECTIONS (Education & Experience) ---

    // Generic function to update a dynamic item
    // We will attach listeners to the container and delegate, or re-attach on add
    
    // EXPERIENCE
    const expListInput = getElement('experience-list');
    const expListPreview = getElement('preview-experience-list');
    const addExpBtn = getElement('add-experience-btn');
    let expCount = 1;

    const createExpPreviewFn = (id, data = {}) => {
        const div = document.createElement('div');
        div.className = 'resume-item';
        div.setAttribute('data-id', id);
        div.innerHTML = `
            <div class="item-header">
                <h4 class="item-title">${data.position || 'Position'}</h4>
                <span class="item-date">${data.start || ''} - ${data.end || ''}</span>
            </div>
            <div class="item-subtitle">${data.company || 'Company'}</div>
            <p class="item-description">${data.desc || ''}</p>
        `;
        return div;
    };

    const attachExpListeners = (element, id) => {
        const company = element.querySelector('.exp-company');
        const position = element.querySelector('.exp-position');
        const start = element.querySelector('.exp-start');
        const end = element.querySelector('.exp-end');
        const desc = element.querySelector('.exp-description');

        const update = () => {
            const previewItem = expListPreview.querySelector(`[data-id="${id}"]`);
            if (previewItem) {
                previewItem.querySelector('.item-title').textContent = position.value;
                previewItem.querySelector('.item-subtitle').textContent = company.value;
                previewItem.querySelector('.item-date').textContent = `${start.value} - ${end.value}`;
                previewItem.querySelector('.item-description').textContent = desc.value;
            }
        };

        [company, position, start, end, desc].forEach(el => {
            el.addEventListener('input', update);
        });
    };

    // Initialize first item
    attachExpListeners(expListInput.querySelector('[data-id="exp-1"]'), 'exp-1');

    addExpBtn.addEventListener('click', () => {
        expCount++;
        const id = `exp-${expCount}`;
        
        // Add Input Form
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.setAttribute('data-id', id);
        div.innerHTML = `
             <div class="form-group">
                <label>Company Name</label>
                <input type="text" class="exp-company" placeholder="New Company">
            </div>
            <div class="form-group">
                <label>Position</label>
                <input type="text" class="exp-position" placeholder="New Position">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="text" class="exp-start" placeholder="Start Date">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="text" class="exp-end" placeholder="Present">
                </div>
            </div>
             <div class="form-group">
                <label>Description</label>
                <textarea class="exp-description" rows="3" placeholder="Description..."></textarea>
            </div>
        `;
        expListInput.appendChild(div);

        // Add Preview Item
        const previewDiv = createExpPreviewFn(id);
        expListPreview.appendChild(previewDiv);

        // Attach listeners
        attachExpListeners(div, id);
    });

    // EDUCATION
    const eduListInput = getElement('education-list');
    const eduListPreview = getElement('preview-education-list');
    const addEduBtn = getElement('add-education-btn');
    let eduCount = 1;

    const createEduPreviewFn = (id, data = {}) => {
        const div = document.createElement('div');
        div.className = 'resume-item';
        div.setAttribute('data-id', id);
        div.innerHTML = `
            <div class="item-header">
                <h4 class="item-title">${data.school || 'School'}</h4>
                <span class="item-date">${data.year || ''}</span>
            </div>
            <div class="item-subtitle">${data.degree || 'Degree'}</div>
        `;
        return div;
    };

    const attachEduListeners = (element, id) => {
        const school = element.querySelector('.edu-school');
        const degree = element.querySelector('.edu-degree');
        const year = element.querySelector('.edu-year');

        const update = () => {
            const previewItem = eduListPreview.querySelector(`[data-id="${id}"]`);
            if (previewItem) {
                previewItem.querySelector('.item-title').textContent = school.value;
                previewItem.querySelector('.item-subtitle').textContent = degree.value;
                previewItem.querySelector('.item-date').textContent = year.value;
            }
        };

        [school, degree, year].forEach(el => {
            el.addEventListener('input', update);
        });
    };

    // Initialize first item
    attachEduListeners(eduListInput.querySelector('[data-id="edu-1"]'), 'edu-1');

    addEduBtn.addEventListener('click', () => {
        eduCount++;
        const id = `edu-${eduCount}`;

        // Add Input Form
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.setAttribute('data-id', id);
        div.innerHTML = `
             <div class="form-group">
                <label>School / University</label>
                <input type="text" class="edu-school" placeholder="School">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="Degree">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" class="edu-year" placeholder="Year">
                </div>
            </div>
        `;
        eduListInput.appendChild(div);

        // Add Preview Item
        const previewDiv = createEduPreviewFn(id);
        eduListPreview.appendChild(previewDiv);

        // Attach listeners
        attachEduListeners(div, id);
    });


    // --- PRINT ---
    getElement('print-btn').addEventListener('click', () => {
        window.print();
    });

});
