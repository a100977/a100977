// Main Application Logic for Legal Eviction Notice Generator

// Global state
let currentState = null;
let currentNoticeType = null;
let currentNoticeData = null;
let formData = {};

// Initialize application when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    populateStateDropdown();
    attachEventListeners();
    console.log('Legal Eviction Notice Generator initialized');
}

// Populate state dropdown
function populateStateDropdown() {
    const stateSelect = document.getElementById('state-select');
    const states = getAllStates();

    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

// Attach event listeners
function attachEventListeners() {
    const stateSelect = document.getElementById('state-select');
    const noticeTypeSelect = document.getElementById('notice-type-select');
    const loadFormBtn = document.getElementById('load-form-btn');
    const previewBtn = document.getElementById('preview-btn');
    const generatePdfBtn = document.getElementById('generate-pdf-btn');
    const resetBtn = document.getElementById('reset-btn');

    stateSelect.addEventListener('change', handleStateChange);
    noticeTypeSelect.addEventListener('change', handleNoticeTypeChange);
    loadFormBtn.addEventListener('click', handleLoadForm);
    previewBtn.addEventListener('click', handlePreview);
    generatePdfBtn.addEventListener('click', handleGeneratePDF);
    resetBtn.addEventListener('click', handleReset);
}

// Handle state selection change
function handleStateChange(event) {
    currentState = event.target.value;
    const noticeTypeSelect = document.getElementById('notice-type-select');

    if (currentState) {
        // Enable and populate notice type dropdown
        noticeTypeSelect.disabled = false;
        noticeTypeSelect.innerHTML = '<option value="">-- Select Notice Type --</option>';

        const noticeTypes = getNoticeTypesForState(currentState);
        Object.keys(noticeTypes).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = noticeTypes[key].name;
            noticeTypeSelect.appendChild(option);
        });

        // Reset form
        hideSection('legal-info-section');
        hideSection('form-section');
        hideSection('preview-section');
        document.getElementById('load-form-btn').disabled = true;
    } else {
        noticeTypeSelect.disabled = true;
        noticeTypeSelect.innerHTML = '<option value="">-- Select a State First --</option>';
    }
}

// Handle notice type selection change
function handleNoticeTypeChange(event) {
    currentNoticeType = event.target.value;
    const loadFormBtn = document.getElementById('load-form-btn');

    if (currentNoticeType) {
        loadFormBtn.disabled = false;
    } else {
        loadFormBtn.disabled = true;
        hideSection('legal-info-section');
        hideSection('form-section');
        hideSection('preview-section');
    }
}

// Handle load form button click
function handleLoadForm() {
    if (!currentState || !currentNoticeType) return;

    currentNoticeData = getNoticeData(currentState, currentNoticeType);

    if (currentNoticeData) {
        displayLegalInfo();
        displayForm();
        showSection('legal-info-section');
        showSection('form-section');
        hideSection('preview-section');

        // Scroll to legal info section
        document.getElementById('legal-info-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Display legal information
function displayLegalInfo() {
    // Display citations
    const citationsContent = document.getElementById('citations-content');
    citationsContent.innerHTML = '';
    currentNoticeData.citations.forEach(citation => {
        const div = document.createElement('div');
        div.className = 'citation';
        div.textContent = citation;
        citationsContent.appendChild(div);
    });

    // Display timelines
    const timelinesContent = document.getElementById('timelines-content');
    timelinesContent.innerHTML = '<ul></ul>';
    const timelinesList = timelinesContent.querySelector('ul');
    currentNoticeData.timelines.forEach(timeline => {
        const li = document.createElement('li');
        li.className = 'timeline-item';
        li.textContent = timeline;
        timelinesList.appendChild(li);
    });

    // Display requirements
    const requirementsHtml = '<h4>Requirements:</h4><ul>' +
        currentNoticeData.requirements.map(req => `<li class="requirement">${req}</li>`).join('') +
        '</ul>';
    timelinesContent.innerHTML += requirementsHtml;

    // Display next steps
    const nextStepsContent = document.getElementById('next-steps-content');
    nextStepsContent.innerHTML = '<ol></ol>';
    const nextStepsList = nextStepsContent.querySelector('ol');
    currentNoticeData.nextSteps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        nextStepsList.appendChild(li);
    });
}

// Display form fields
function displayForm() {
    const formFields = document.getElementById('form-fields');
    formFields.innerHTML = '';

    currentNoticeData.fields.forEach(field => {
        const fieldContainer = document.createElement('div');
        fieldContainer.className = 'form-group' + (field.fullWidth ? ' form-field-full' : '');

        const label = document.createElement('label');
        label.setAttribute('for', field.name);
        label.className = field.required ? 'required' : '';
        label.textContent = field.label;

        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
            input.rows = 4;
        } else if (field.type === 'select') {
            input = document.createElement('select');
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = '-- Select --';
            input.appendChild(defaultOption);

            field.options.forEach(optionText => {
                const option = document.createElement('option');
                option.value = optionText;
                option.textContent = optionText;
                input.appendChild(option);
            });
        } else {
            input = document.createElement('input');
            input.type = field.type;
        }

        input.id = field.name;
        input.name = field.name;
        input.required = field.required;

        // Set today's date for notice date fields
        if (field.name === 'noticeDate' && field.type === 'date') {
            input.value = new Date().toISOString().split('T')[0];
        }

        fieldContainer.appendChild(label);
        fieldContainer.appendChild(input);
        formFields.appendChild(fieldContainer);
    });
}

// Collect form data
function collectFormData() {
    formData = {};
    currentNoticeData.fields.forEach(field => {
        const input = document.getElementById(field.name);
        if (input) {
            formData[field.name] = input.value;
        }
    });
    return formData;
}

// Validate form
function validateForm() {
    let isValid = true;
    let firstInvalidField = null;

    currentNoticeData.fields.forEach(field => {
        const input = document.getElementById(field.name);
        if (field.required && !input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ef4444';
            if (!firstInvalidField) {
                firstInvalidField = input;
            }
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });

    if (!isValid && firstInvalidField) {
        firstInvalidField.focus();
        alert('Please fill in all required fields (marked with *)');
    }

    return isValid;
}

// Handle preview
function handlePreview() {
    if (!validateForm()) return;

    collectFormData();
    const previewContent = generateNoticeText();

    document.getElementById('preview-content').innerHTML = previewContent;
    showSection('preview-section');
    document.getElementById('preview-section').scrollIntoView({ behavior: 'smooth' });
}

// Generate notice text for preview
function generateNoticeText() {
    let html = `
        <div style="font-family: 'Times New Roman', serif; line-height: 1.8; max-width: 800px; margin: 0 auto;">
            <h3 style="text-align: center; text-transform: uppercase; margin-bottom: 30px;">
                ${currentNoticeData.name}
            </h3>

            <p><strong>Date:</strong> ${formatDate(formData.noticeDate)}</p>

            <p style="margin-top: 20px;"><strong>TO:</strong> ${formData.tenantName}</p>
            <p><strong>Property Address:</strong> ${formData.propertyAddress}</p>

            <p style="margin-top: 30px;"><strong>FROM:</strong> ${formData.landlordName}</p>
            <p>${formData.landlordAddress}</p>
            ${formData.landlordPhone ? `<p>Phone: ${formData.landlordPhone}</p>` : ''}

            <div style="margin-top: 30px; border-top: 2px solid #000; padding-top: 20px;">
    `;

    // Generate notice body based on notice type
    if (currentNoticeType.includes('pay-or-quit')) {
        html += `
            <p style="margin-bottom: 15px;">
                <strong>YOU ARE HEREBY NOTIFIED</strong> that you are indebted to the undersigned
                in the sum of <strong>$${formData.rentAmount || formData.totalDue || formData.amountDue}</strong>
                for rent and charges due for the period(s): <strong>${formData.rentalPeriod}</strong>.
            </p>

            <p style="margin-bottom: 15px;">
                <strong>YOU ARE REQUIRED</strong> to pay said rent in full within the time period
                specified by law, or to vacate and surrender possession of the above-described premises.
            </p>

            <p style="margin-bottom: 15px;">
                If you fail to do so, legal proceedings will be instituted against you to recover
                possession of the premises, declare the forfeiture of the rental agreement, and recover
                rents, damages, and costs of suit.
            </p>
        `;
    } else if (currentNoticeType.includes('lease-violation') || currentNoticeType.includes('cure')) {
        html += `
            <p style="margin-bottom: 15px;">
                <strong>YOU ARE HEREBY NOTIFIED</strong> that you are in violation of your lease
                agreement for the following reason(s):
            </p>

            <div style="background: #f9fafb; padding: 15px; margin: 15px 0; border-left: 3px solid #ef4444;">
                ${formData.leaseViolation || formData.violation}
            </div>

            <p style="margin-bottom: 15px;">
                <strong>Lease Provision Violated:</strong> ${formData.leaseProvision || formData.leaseClause}
            </p>

            <p style="margin-bottom: 15px;">
                <strong>YOU ARE REQUIRED</strong> to remedy this violation within the time period
                specified by law, or to vacate and surrender possession of the premises.
            </p>

            <p style="margin-bottom: 15px;">
                If you fail to cure this violation or vacate the premises within the specified time,
                legal proceedings will be instituted against you to recover possession of the premises.
            </p>
        `;
    } else if (currentNoticeType.includes('termination')) {
        html += `
            <p style="margin-bottom: 15px;">
                <strong>YOU ARE HEREBY NOTIFIED</strong> that your tenancy of the above-described
                premises is terminated effective <strong>${formatDate(formData.terminationDate)}</strong>.
            </p>

            <p style="margin-bottom: 15px;">
                <strong>YOU ARE REQUIRED</strong> to vacate and surrender possession of the premises
                on or before the termination date specified above.
            </p>

            <p style="margin-bottom: 15px;">
                If you fail to vacate the premises by the termination date, legal proceedings will
                be instituted against you to recover possession of the premises, along with damages
                and costs of suit.
            </p>
        `;
    } else if (currentNoticeType.includes('immediate') || currentNoticeType.includes('unconditional')) {
        html += `
            <p style="margin-bottom: 15px;">
                <strong>YOU ARE HEREBY NOTIFIED</strong> that your tenancy is immediately terminated
                due to the following material and irreparable breach:
            </p>

            <div style="background: #fef2f2; padding: 15px; margin: 15px 0; border-left: 3px solid #dc2626;">
                ${formData.irreparableBreach || formData.violationDescription}
            </div>

            <p style="margin-bottom: 15px;">
                <strong>YOU ARE REQUIRED</strong> to immediately vacate and surrender possession
                of the premises. There is no opportunity to cure this breach.
            </p>

            <p style="margin-bottom: 15px;">
                Legal proceedings will be instituted immediately to recover possession of the premises,
                along with all applicable damages and costs.
            </p>
        `;
    }

    // Add legal citations
    html += `
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc;">
            <p style="font-size: 0.9em;"><strong>Legal Authority:</strong></p>
            <ul style="font-size: 0.9em; margin-left: 20px;">
    `;

    currentNoticeData.citations.forEach(citation => {
        html += `<li>${citation}</li>`;
    });

    html += `
            </ul>
        </div>

        <div style="margin-top: 50px;">
            <p>___________________________________________</p>
            <p><strong>Signature of Landlord/Agent</strong></p>
            <br>
            <p>${formData.landlordName}</p>
            <p>${formData.landlordAddress}</p>
        </div>

        <div style="margin-top: 30px; padding: 15px; background: #fef3c7; border: 1px solid #f59e0b; font-size: 0.85em;">
            <p><strong>PROOF OF SERVICE</strong></p>
            <p>Method of Service: ___________________________</p>
            <p>Date Served: ___________________________</p>
            <p>Served By: ___________________________</p>
        </div>
    </div>
    `;

    return html;
}

// Handle PDF generation
function handleGeneratePDF() {
    if (!validateForm()) return;

    collectFormData();

    // Initialize jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'letter'
    });

    let yPos = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - (margin * 2);

    // Title
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    const title = currentNoticeData.name.toUpperCase();
    const titleWidth = doc.getTextWidth(title);
    doc.text(title, (pageWidth - titleWidth) / 2, yPos);
    yPos += 15;

    // Date
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.text(`Date: ${formatDate(formData.noticeDate)}`, margin, yPos);
    yPos += 10;

    // TO section
    doc.setFont(undefined, 'bold');
    doc.text('TO:', margin, yPos);
    doc.setFont(undefined, 'normal');
    doc.text(formData.tenantName, margin + 15, yPos);
    yPos += 7;

    doc.text(`Property Address: ${formData.propertyAddress}`, margin, yPos);
    yPos += 10;

    // FROM section
    doc.setFont(undefined, 'bold');
    doc.text('FROM:', margin, yPos);
    doc.setFont(undefined, 'normal');
    doc.text(formData.landlordName, margin + 20, yPos);
    yPos += 7;
    doc.text(formData.landlordAddress, margin, yPos);
    yPos += 7;
    if (formData.landlordPhone) {
        doc.text(`Phone: ${formData.landlordPhone}`, margin, yPos);
        yPos += 7;
    }
    yPos += 5;

    // Separator line
    doc.setLineWidth(0.5);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;

    // Notice body
    doc.setFontSize(11);
    let noticeText = '';

    if (currentNoticeType.includes('pay-or-quit')) {
        noticeText = `YOU ARE HEREBY NOTIFIED that you are indebted to the undersigned in the sum of $${formData.rentAmount || formData.totalDue || formData.amountDue} for rent and charges due for the period(s): ${formData.rentalPeriod}.\n\n`;
        noticeText += `YOU ARE REQUIRED to pay said rent in full within the time period specified by law, or to vacate and surrender possession of the above-described premises.\n\n`;
        noticeText += `If you fail to do so, legal proceedings will be instituted against you to recover possession of the premises, declare the forfeiture of the rental agreement, and recover rents, damages, and costs of suit.`;
    } else if (currentNoticeType.includes('lease-violation') || currentNoticeType.includes('cure')) {
        noticeText = `YOU ARE HEREBY NOTIFIED that you are in violation of your lease agreement for the following reason(s):\n\n`;
        noticeText += `${formData.leaseViolation || formData.violation}\n\n`;
        noticeText += `Lease Provision Violated: ${formData.leaseProvision || formData.leaseClause}\n\n`;
        noticeText += `YOU ARE REQUIRED to remedy this violation within the time period specified by law, or to vacate and surrender possession of the premises.\n\n`;
        noticeText += `If you fail to cure this violation or vacate the premises within the specified time, legal proceedings will be instituted against you.`;
    } else if (currentNoticeType.includes('termination')) {
        noticeText = `YOU ARE HEREBY NOTIFIED that your tenancy of the above-described premises is terminated effective ${formatDate(formData.terminationDate)}.\n\n`;
        noticeText += `YOU ARE REQUIRED to vacate and surrender possession of the premises on or before the termination date specified above.\n\n`;
        noticeText += `If you fail to vacate the premises by the termination date, legal proceedings will be instituted against you to recover possession of the premises, along with damages and costs of suit.`;
    } else if (currentNoticeType.includes('immediate') || currentNoticeType.includes('unconditional')) {
        noticeText = `YOU ARE HEREBY NOTIFIED that your tenancy is immediately terminated due to the following material breach:\n\n`;
        noticeText += `${formData.irreparableBreach || formData.violationDescription}\n\n`;
        noticeText += `YOU ARE REQUIRED to immediately vacate and surrender possession of the premises. There is no opportunity to cure this breach.\n\n`;
        noticeText += `Legal proceedings will be instituted immediately to recover possession of the premises, along with all applicable damages and costs.`;
    }

    const textLines = doc.splitTextToSize(noticeText, maxWidth);
    textLines.forEach(line => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(line, margin, yPos);
        yPos += 6;
    });

    yPos += 10;

    // Legal citations
    if (yPos > 230) {
        doc.addPage();
        yPos = 20;
    }

    doc.setFont(undefined, 'bold');
    doc.text('Legal Authority:', margin, yPos);
    yPos += 7;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);

    currentNoticeData.citations.forEach(citation => {
        const citationLines = doc.splitTextToSize(`• ${citation}`, maxWidth - 5);
        citationLines.forEach(line => {
            if (yPos > 250) {
                doc.addPage();
                yPos = 20;
            }
            doc.text(line, margin + 5, yPos);
            yPos += 5;
        });
    });

    yPos += 10;

    // Signature section
    if (yPos > 220) {
        doc.addPage();
        yPos = 20;
    }

    doc.setFontSize(11);
    yPos += 15;
    doc.line(margin, yPos, margin + 80, yPos);
    yPos += 7;
    doc.setFont(undefined, 'bold');
    doc.text('Signature of Landlord/Agent', margin, yPos);
    yPos += 10;
    doc.setFont(undefined, 'normal');
    doc.text(formData.landlordName, margin, yPos);
    yPos += 7;
    doc.text(formData.landlordAddress, margin, yPos);

    // Proof of service
    yPos += 15;
    if (yPos > 230) {
        doc.addPage();
        yPos = 20;
    }

    doc.setFillColor(254, 243, 199);
    doc.rect(margin, yPos, maxWidth, 30, 'F');
    doc.setDrawColor(245, 158, 11);
    doc.rect(margin, yPos, maxWidth, 30, 'S');

    yPos += 7;
    doc.setFont(undefined, 'bold');
    doc.text('PROOF OF SERVICE', margin + 3, yPos);
    yPos += 7;
    doc.setFont(undefined, 'normal');
    doc.text('Method of Service: _______________________________', margin + 3, yPos);
    yPos += 7;
    doc.text('Date Served: _______________________________', margin + 3, yPos);
    yPos += 7;
    doc.text('Served By: _______________________________', margin + 3, yPos);

    // Generate filename
    const filename = `${currentState.replace(/\s+/g, '_')}_${currentNoticeType}_${formData.tenantName.replace(/\s+/g, '_')}_${formData.noticeDate}.pdf`;

    // Save the PDF
    doc.save(filename);

    alert('PDF generated successfully!');
}

// Handle reset
function handleReset() {
    if (confirm('Are you sure you want to reset the form? All entered data will be lost.')) {
        // Clear form fields
        const form = document.getElementById('notice-form');
        form.reset();

        // Reset form data
        formData = {};

        // Hide preview
        hideSection('preview-section');

        // Clear any validation styling
        currentNoticeData.fields.forEach(field => {
            const input = document.getElementById(field.name);
            if (input) {
                input.style.borderColor = '#d1d5db';
            }
        });

        // Scroll back to form
        document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Utility functions
function showSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.remove('hidden');
    }
}

function hideSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('hidden');
    }
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}
