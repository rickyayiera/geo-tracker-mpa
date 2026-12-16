document.addEventListener('DOMContentLoaded', () => {
  const indicatorSelect = document.getElementById('indicator-select');
  const editorFields = document.getElementById('editor-fields');
  const editorStatus = document.getElementById('editor-status');
  const versionLabel = document.getElementById('data-version');
  const form = document.getElementById('methodology-form');
  const saveButton = document.getElementById('save-indicator');
  const saveIcon = document.getElementById('save-indicator-icon');
  const saveLabel = document.getElementById('save-indicator-label');
  const viewLink = document.getElementById('view-indicator-link');
  let indicators = [];
  let revision = '';
  let saveConfirmationTimeout;

  const setStatus = (message, type = 'info') => {
    editorStatus.textContent = message;
    editorStatus.dataset.state = type;
  };

  const selectedIndicator = () => indicators.find(indicator => indicator.id === indicatorSelect.value);

  const resetSaveConfirmation = () => {
    saveButton.classList.remove('save-confirmed');
    saveIcon.textContent = 'save';
    saveLabel.textContent = 'Save';
  };

  const populateForm = () => {
    const indicator = selectedIndicator();
    if (!indicator) return;
    form.querySelectorAll('[data-field]').forEach(field => {
      const value = indicator[field.dataset.field];
      field.value = value === null || value === undefined ? '' : String(value);
    });
    viewLink.href = `indicators.html?indicator=${encodeURIComponent(indicator.id)}`;
    history.replaceState(null, '', `?indicator=${encodeURIComponent(indicator.id)}`);
  };

  const loadIndicators = async () => {
    const response = await fetch('/api/indicators', { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `Unable to load indicators (${response.status}).`);
    if (!Array.isArray(payload.indicators) || typeof payload.revision !== 'string') {
      throw new Error('The local save service returned an invalid indicator dataset.');
    }

    indicators = payload.indicators;
    revision = payload.revision;
    if (window.IndicatorData) {
      window.IndicatorData = {
        ...window.IndicatorData,
        meta: { ...window.IndicatorData.meta, ...(payload.meta || {}) },
        indicators: payload.indicators
      };
      window.IndicatorDataSync.publish();
    }
    versionLabel.textContent = revision.slice(0, 12);
    indicatorSelect.replaceChildren();
    indicators.forEach(indicator => {
      const option = document.createElement('option');
      option.value = indicator.id;
      option.textContent = `${indicator.id} — ${indicator.name}`;
      indicatorSelect.append(option);
    });

    const requestedId = new URLSearchParams(location.search).get('indicator');
    if (indicators.some(indicator => indicator.id === requestedId)) {
      indicatorSelect.value = requestedId;
    }
    indicatorSelect.disabled = false;
    editorFields.disabled = false;
    populateForm();
    setStatus(`${indicators.length} indicators loaded. Edits are saved to assets/js/indicators-data.js.`, 'success');
  };

  indicatorSelect.addEventListener('change', populateForm);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const indicator = selectedIndicator();
    if (!indicator || !form.reportValidity()) return;

    const updates = {};
    form.querySelectorAll('[data-field]').forEach(field => {
      updates[field.dataset.field] = field.dataset.field === 'progress'
        ? (field.value === '' ? null : Number(field.value))
        : field.value;
    });

    clearTimeout(saveConfirmationTimeout);
    resetSaveConfirmation();
    saveButton.disabled = true;
    setStatus(`Saving ${indicator.id}…`, 'info');
    try {
      const response = await fetch(`/api/indicators/${encodeURIComponent(indicator.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ revision, updates })
      });
      const payload = await response.json();
      if (!response.ok) {
        if (response.status === 409) {
          versionLabel.textContent = payload.revision?.slice(0, 12) || 'Changed';
        }
        throw new Error(payload.error || `Unable to save indicator (${response.status}).`);
      }

      Object.assign(indicator, payload.indicator);
      if (window.IndicatorData) {
        const loadedIndicator = window.IndicatorData.indicators.find(item => item.id === indicator.id);
        if (loadedIndicator) Object.assign(loadedIndicator, payload.indicator);
        window.IndicatorData.meta.lastRefresh = payload.lastRefresh;
      }
      window.IndicatorDataSync.publish();
      const selectedOption = indicatorSelect.selectedOptions[0];
      if (selectedOption) selectedOption.textContent = `${indicator.id} — ${indicator.name}`;
      revision = payload.revision;
      versionLabel.textContent = revision.slice(0, 12);
      saveIcon.textContent = 'check';
      saveLabel.textContent = 'Saved';
      saveButton.classList.remove('save-confirmed');
      requestAnimationFrame(() => saveButton.classList.add('save-confirmed'));
      saveConfirmationTimeout = setTimeout(resetSaveConfirmation, 1800);
      setStatus(`${indicator.id} saved. Other open pages now show the updated values.`, 'success');
    } catch (error) {
      setStatus(error.message, 'error');
    } finally {
      saveButton.disabled = false;
    }
  });

  loadIndicators().catch(error => {
    indicatorSelect.disabled = true;
    editorFields.disabled = true;
    versionLabel.textContent = 'Unavailable';
    const help = error instanceof TypeError
      ? ' Start the site with “python3 server.py” to enable editing and saving.'
      : '';
    setStatus(`${error.message}${help}`, 'error');
  });
});
