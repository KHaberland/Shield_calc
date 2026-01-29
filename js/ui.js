/**
 * Управление пользовательским интерфейсом
 * Отображение шагов, обработка событий, обновление DOM
 */

class UI {
  constructor(calculator) {
    this.calculator = calculator;
    this.currentStep = 1;
    this.compareSelection = new Set();
    this.compareGroupId = null;
    this.defaultScore = Number.isFinite(window.defaultScore) ? window.defaultScore : 3;
    this.storageKey = 'shield_calc_editor_state';
    this.missingTranslations = new Set();
    this.init();
  }

  getStorageItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn('Не удалось прочитать localStorage', error);
      return null;
    }
  }

  setStorageItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn('Не удалось записать localStorage', error);
      return false;
    }
  }

  /**
   * Инициализация UI
   */
  init() {
    this.loadEditorState();
    this.renderStep1();
    this.updateProgress();
    this.renderEditorPanel();
  }

  /**
   * Обновление индикатора прогресса
   */
  updateProgress() {
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
      const progress = (this.currentStep / 5) * 100;
      progressBar.style.width = `${progress}%`;
      progressBar.setAttribute('aria-valuenow', this.currentStep);
    }

    // Обновление активных шагов
    for (let i = 1; i <= 5; i++) {
      const stepElement = document.getElementById(`step-indicator-${i}`);
      if (stepElement) {
        if (i < this.currentStep) {
          stepElement.classList.add('completed');
          stepElement.classList.remove('active');
        } else if (i === this.currentStep) {
          stepElement.classList.add('active');
          stepElement.classList.remove('completed');
        } else {
          stepElement.classList.remove('active', 'completed');
        }
      }
    }
  }

  shouldSkipRender(stepId, stepKey) {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return false;
    const lang = (window.getLang ? window.getLang() : 'ru').toLowerCase();
    const resolvedKey = `${lang}|${stepKey}`;
    const currentStep = stepContent.dataset.step;
    const currentKey = stepContent.dataset.stepKey;
    if (currentStep === String(stepId) && currentKey === resolvedKey) {
      return true;
    }
    stepContent.dataset.step = String(stepId);
    stepContent.dataset.stepKey = resolvedKey;
    return false;
  }

  /**
   * Шаг 1: Выбор материала
   */
  renderStep1() {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return;

    const materials = this.calculator.getMaterials();
    const stepKey = materials
      .map(material => `${material.id}:${this.getLocalizedText(material.name, { type: 'material-name', gasId: material.id })}`)
      .join('|');
    if (this.shouldSkipRender(1, stepKey)) {
      this.currentStep = 1;
      this.updateProgress();
      return;
    }
    
    stepContent.innerHTML = `
      <div class="row g-3">
        ${materials.map(material => `
          <div class="col-md-4">
            <div class="card material-card h-100" data-material-id="${material.id}">
              <div class="card-body text-center">
                <h5 class="card-title">${this.getLocalizedText(material.name, { type: 'material-name', gasId: material.id })}</h5>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Добавление обработчиков событий
    stepContent.querySelectorAll('.material-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const materialId = e.currentTarget.dataset.materialId;
        this.selectMaterial(materialId);
      });
    });

    this.currentStep = 1;
    this.updateProgress();
  }

  /**
   * Выбор материала
   */
  selectMaterial(materialId) {
    if (this.calculator.selectMaterial(materialId)) {
      // Визуальная обратная связь
      document.querySelectorAll('.material-card').forEach(card => {
        card.classList.remove('selected');
      });
      const selectedCard = document.querySelector(`[data-material-id="${materialId}"]`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }

      // Переход к следующему шагу
      setTimeout(() => {
        this.renderStep2();
      }, 300);
    }
  }

  /**
   * Шаг 2: Выбор процесса
   */
  renderStep2() {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return;

    const t = window.t || ((key) => key);
    const processes = this.calculator.getAvailableProcesses();
    const backLabel = t('button.back');
    const stepKey = `${this.calculator.selectedMaterial || ''}|${processes.join('|')}|${backLabel}`;
    if (this.shouldSkipRender(2, stepKey)) {
      this.currentStep = 2;
      this.updateProgress();
      return;
    }
    
    stepContent.innerHTML = `
      <div class="row g-3">
        ${processes.map(process => `
          <div class="col-md-6">
            <div class="card process-card h-100" data-process="${process}">
              <div class="card-body text-center">
                <h4 class="card-title">${process}</h4>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="mt-3">
        <button class="btn btn-outline-secondary btn-back" data-step="1">
          <i class="bi bi-arrow-left"></i> ${t('button.back')}
        </button>
      </div>
    `;

    // Добавление обработчиков событий
    stepContent.querySelectorAll('.process-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const process = e.currentTarget.dataset.process;
        this.selectProcess(process);
      });
    });

    // Обработчик кнопки "Назад"
    const backButton = stepContent.querySelector('.btn-back');
    if (backButton) {
      backButton.addEventListener('click', () => {
        const step = parseInt(backButton.dataset.step);
        this.goToStep(step);
      });
    }

    this.currentStep = 2;
    this.updateProgress();
  }

  /**
   * Выбор процесса
   */
  selectProcess(process) {
    if (this.calculator.selectProcess(process)) {
      // Визуальная обратная связь
      document.querySelectorAll('.process-card').forEach(card => {
        card.classList.remove('selected');
      });
      const selectedCard = document.querySelector(`[data-process="${process}"]`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }

      // Переход к следующему шагу
      setTimeout(() => {
        this.renderStep3();
      }, 300);
    }
  }

  /**
   * Шаг 3: Выбор толщины
   */
  renderStep3() {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return;

    const t = window.t || ((key) => key);
    const thicknesses = this.calculator.getAvailableThicknesses();
    const backLabel = t('button.back');
    const thicknessKey = thicknesses
      .map(option => `${option.id}:${option.label}`)
      .join('|');
    const stepKey = `${this.calculator.selectedMaterial || ''}|${this.calculator.selectedProcess || ''}|${thicknessKey}|${backLabel}`;
    if (this.shouldSkipRender(3, stepKey)) {
      this.currentStep = 3;
      this.updateProgress();
      return;
    }
    
    stepContent.innerHTML = `
      <div class="row g-3">
        ${thicknesses.map(option => `
          <div class="col-md-6">
            <div class="card thickness-card h-100" data-thickness-id="${option.id}">
              <div class="card-body text-center">
                <h4 class="card-title">${option.label}</h4>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="mt-3">
        <button class="btn btn-outline-secondary btn-back" data-step="2">
          <i class="bi bi-arrow-left"></i> ${t('button.back')}
        </button>
      </div>
    `;

    // Добавление обработчиков событий
    stepContent.querySelectorAll('.thickness-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const thicknessId = e.currentTarget.dataset.thicknessId;
        this.selectThickness(thicknessId);
      });
    });

    // Обработчик кнопки "Назад"
    const backButton = stepContent.querySelector('.btn-back');
    if (backButton) {
      backButton.addEventListener('click', () => {
        const step = parseInt(backButton.dataset.step);
        this.goToStep(step);
      });
    }

    this.currentStep = 3;
    this.updateProgress();
  }

  /**
   * Выбор толщины
   */
  selectThickness(thicknessId) {
    if (this.calculator.selectThickness(thicknessId)) {
      // Визуальная обратная связь
      document.querySelectorAll('.thickness-card').forEach(card => {
        card.classList.remove('selected');
      });
      const selectedCard = document.querySelector(`[data-thickness-id="${thicknessId}"]`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }

      // Переход к следующему шагу
      setTimeout(() => {
        this.renderStep4();
      }, 300);
    }
  }

  /**
   * Шаг 4: Выбор газа
   */
  renderStep4() {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return;

    const t = window.t || ((key) => key);
    const availableGases = this.calculator.getAvailableGases();
    const rootProtectionRequired = this.calculator.isRootProtectionRequired();
    const rootProtectionWarning = t('rootProtection.warning');
    const rootGases = rootProtectionRequired ? this.calculator.getRootProtectionGases() : [];
    const gasesKey = availableGases
      .map(gas => `${gas.id}:${this.getLocalizedText(gas.name, { type: 'gas-name', gasId: gas.id })}`)
      .join('|');
    const rootKey = rootProtectionRequired
      ? `root:${rootGases.map(gas => `${gas.id}:${this.getLocalizedText(gas.name, { type: 'gas-name', gasId: gas.id })}`).join('|')}`
      : 'root:none';
    const backLabel = t('button.back');
    const alertImportant = t('alert.important');
    const rootGasesLabel = t('rootProtection.gases');
    const stepKey = `${this.calculator.selectedMaterial || ''}|${this.calculator.selectedProcess || ''}|${this.calculator.selectedThickness || ''}|${gasesKey}|${rootKey}|${backLabel}|${alertImportant}|${rootGasesLabel}|${rootProtectionWarning}`;
    if (this.shouldSkipRender(4, stepKey)) {
      this.currentStep = 4;
      this.updateProgress();
      return;
    }
    
    let html = `
      <div class="row g-3">
        ${availableGases.map(gas => `
          <div class="col-md-6 col-lg-4">
            <div class="card gas-card h-100" data-gas-id="${gas.id}">
              <div class="card-body text-center">
                <h5 class="card-title">${this.getLocalizedText(gas.name, { type: 'gas-name', gasId: gas.id })}</h5>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Добавление информации о защите корня шва
    if (rootProtectionRequired && rootProtectionWarning) {
      html += `
        <div class="alert alert-warning mt-4" role="alert">
          <h6 class="alert-heading"><i class="bi bi-exclamation-triangle"></i> ${t('alert.important')}</h6>
          <p>${rootProtectionWarning}</p>
          <hr>
          <p class="mb-0"><strong>${t('rootProtection.gases')}</strong></p>
          <ul class="mb-0">
            ${rootGases.map(gas => `<li>${this.getLocalizedText(gas.name, { type: 'gas-name', gasId: gas.id })}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    html += `
      <div class="mt-3">
        <button class="btn btn-outline-secondary btn-back" data-step="3">
          <i class="bi bi-arrow-left"></i> ${t('button.back')}
        </button>
      </div>
    `;

    stepContent.innerHTML = html;

    // Добавление обработчиков событий
    stepContent.querySelectorAll('.gas-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const gasId = e.currentTarget.dataset.gasId;
        this.selectGas(gasId);
      });
    });

    // Обработчик кнопки "Назад"
    const backButton = stepContent.querySelector('.btn-back');
    if (backButton) {
      backButton.addEventListener('click', () => {
        const step = parseInt(backButton.dataset.step);
        this.goToStep(step);
      });
    }

    this.currentStep = 4;
    this.updateProgress();
  }

  /**
   * Выбор газа
   */
  selectGas(gasId) {
    if (this.calculator.selectGas(gasId)) {
      // Визуальная обратная связь
      document.querySelectorAll('.gas-card').forEach(card => {
        card.classList.remove('selected');
      });
      const selectedCard = document.querySelector(`[data-gas-id="${gasId}"]`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }

      // Переход к следующему шагу
      setTimeout(() => {
        this.renderStep5();
      }, 300);
    }
  }

  /**
   * Шаг 5: Информация о газе
   */
  renderStep5() {
    const stepContent = document.getElementById('step-content');
    if (!stepContent) return;

    const t = window.t || ((key) => key);
    const gasInfo = this.calculator.getGasInfo();
    if (!gasInfo) {
      stepContent.innerHTML = `<p class="text-danger">${t('error.gasNotFound')}</p>`;
      return;
    }

    const renderThumbsUp = (score) => {
      const raw = Number(score);
      if (!Number.isFinite(raw) || raw <= 0) return '';
      const clamped = Math.min(5, Math.max(1, raw));
      const fullCount = Math.floor(clamped);
      const hasHalf = Math.round((clamped - fullCount) * 10) >= 5;
      const fullIcons = `<i class="bi bi-hand-thumbs-up-fill me-1"></i>`.repeat(fullCount);
      const halfIcon = hasHalf
        ? `<span class="thumb-half me-1" aria-hidden="true">` +
          `<i class="bi bi-hand-thumbs-up-fill thumb-half-left"></i>` +
          `<i class="bi bi-hand-thumbs-up-fill thumb-half-right"></i>` +
        `</span>`
        : '';
      const numberText = clamped % 1 === 0 ? clamped.toFixed(0) : clamped.toFixed(1);
      return `<span class="text-success ms-2">${fullIcons}${halfIcon}<span class="ms-2">${numberText}</span></span>`;
    };

    const renderCriteriaRow = (label, score) => {
      return `
        <div class="row mb-3">
          <div class="col-md-6">
            <strong>${label}</strong>
            <div class="mt-1">${renderThumbsUp(score)}</div>
          </div>
        </div>
      `;
    };

    const criteriaData = this.calculator.getCriteriaForGas(gasInfo.id);
    const averageScore = this.calculator.getCriteriaAverageScore(gasInfo.id);
    const criteriaHtml = criteriaData
      ? criteriaData.criteria.map(item => renderCriteriaRow(this.getLocalizedText(item.label, { type: 'criteria-label', gasId: gasInfo.id, criterionId: item.id }), criteriaData.scores[item.id])).join('')
      : '';
    const isoShort = gasInfo.isoStandard?.replace('ISO EN 14175: ', '') || '';
    const isoFull = (gasInfo.isoStandardFull || '').trim();
    const isoText = isoFull ? `${isoShort} — ${isoFull}` : isoShort;
    const applicationText = this.getLocalizedText(gasInfo.application, {
      type: 'application',
      gasId: gasInfo.id
    });
    const compareGroupId = criteriaData?.groupId || null;
    if (this.compareGroupId && compareGroupId && this.compareGroupId !== compareGroupId) {
      this.compareSelection.clear();
      this.compareGroupId = null;
    }
    const compareChecked = this.compareSelection.has(gasInfo.id);
    const criteriaSignature = criteriaData
      ? criteriaData.criteria
        .map(item => `${item.id}:${this.getLocalizedText(item.label, { type: 'criteria-label', gasId: gasInfo.id, criterionId: item.id })}:${criteriaData.scores[item.id]}`)
        .join('|')
      : '';
    const compareKey = Array.from(this.compareSelection).sort().join('|');
    const stepKey = [
      gasInfo.id,
      gasInfo.isoStandard || '',
      gasInfo.isoStandardFull || '',
      gasInfo.penetration || '',
      gasInfo.smokeEmission || '',
      gasInfo.spatter || '',
      gasInfo.porosityRisk || '',
      gasInfo.silicateIslands || '',
      gasInfo.cleaningDifficulty || '',
      criteriaSignature,
      averageScore ?? '',
      applicationText || '',
      compareGroupId || '',
      compareKey
    ].join('|');
    if (this.shouldSkipRender(5, stepKey)) {
      this.currentStep = 5;
      this.updateProgress();
      return;
    }
    const compareSectionId = 'compare-section';
    const compareLabel = t('label.compare');
    const compareNote = t('note.scoreScale');

    const renderCompareCard = (compareGasId) => {
      const compareInfo = this.calculator.getGasInfoById(compareGasId);
      const compareCriteria = this.calculator.getCriteriaForGas(compareGasId);
      if (!compareInfo || !compareCriteria) return '';
      const compareAverage = this.calculator.getCriteriaAverageScore(compareGasId);
      const compareIsoShort = compareInfo.isoStandard?.replace('ISO EN 14175: ', '') || '';
      const compareIsoFull = (compareInfo.isoStandardFull || '').trim();
      const compareIsoText = compareIsoFull ? `${compareIsoShort} — ${compareIsoFull}` : compareIsoShort;
      const criteriaRows = compareCriteria.criteria
        .map(item => renderCriteriaRow(this.getLocalizedText(item.label, { type: 'criteria-label', gasId: compareGasId, criterionId: item.id }), compareCriteria.scores[item.id]))
        .join('');
      return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 border">
            <div class="card-header bg-light">
              <h6 class="mb-0">${this.getLocalizedText(compareInfo.name, { type: 'gas-name', gasId: compareGasId })}</h6>
            </div>
            <div class="card-body">
              <p class="mb-2"><strong>${t('label.iso')}</strong> ${compareIsoText}</p>
              ${criteriaRows}
              ${compareAverage !== null ? `
              <div class="row mb-2">
                <div class="col-md-12">
                  <strong>${t('label.totalScore')}</strong>
                  <span class="ms-2">${compareAverage.toFixed(1)}</span>
                </div>
              </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    };

    const renderCompareSection = () => {
      if (!this.compareSelection.size || !compareGroupId) return '';
      const cards = Array.from(this.compareSelection)
        .filter(id => this.calculator.getCriteriaForGas(id)?.groupId === compareGroupId)
        .map(id => renderCompareCard(id))
        .join('');
      if (!cards) return '';
      return `
        <div class="mt-4" id="${compareSectionId}">
          <h5 class="mb-3">${t('title.compare')}</h5>
          <div class="row g-3">
            ${cards}
          </div>
        </div>
      `;
    };

    stepContent.innerHTML = `
      <div class="card">
        <div class="card-header bg-primary text-white">
          <h4 class="mb-0">${this.getLocalizedText(gasInfo.name, { type: 'gas-name', gasId: gasInfo.id })}</h4>
        </div>
        <div class="card-body">
          <div class="row mb-3">
            <div class="col-md-6">
              <strong>${t('label.iso')} ${isoText}</strong>
            </div>
          </div>
          
          ${criteriaHtml}
          ${averageScore !== null ? `
          <div class="row mb-2">
            <div class="col-md-6">
              <strong>${t('label.totalScore')}</strong>
              <span class="ms-2">${averageScore.toFixed(1)}</span>
            </div>
          </div>
          ` : ''}
          <div class="row mb-2">
            <div class="col-md-12">
              <p class="text-muted small mb-0">${compareNote}</p>
            </div>
          </div>
          ${applicationText ? `
          <div class="row mb-3">
            <div class="col-md-12">
              <strong>${t('label.application')}</strong>
              <p>${applicationText}</p>
            </div>
          </div>
          ` : ''}
          <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="compare-${gasInfo.id}" ${compareChecked ? 'checked' : ''}>
            <label class="form-check-label" for="compare-${gasInfo.id}">${compareLabel}</label>
          </div>

        </div>
      </div>
      ${renderCompareSection()}

      <div class="mt-4">
        <button class="btn btn-primary btn-reset">
          <i class="bi bi-arrow-clockwise"></i> ${t('button.reset')}
        </button>
        <button class="btn btn-outline-secondary ms-2 btn-back" data-step="4">
          <i class="bi bi-arrow-left"></i> ${t('button.back')}
        </button>
      </div>
    `;

    // Обработчики кнопок
    const resetButton = stepContent.querySelector('.btn-reset');
    if (resetButton) {
      resetButton.addEventListener('click', () => {
        this.reset();
      });
    }

    const backButton = stepContent.querySelector('.btn-back');
    if (backButton) {
      backButton.addEventListener('click', () => {
        const step = parseInt(backButton.dataset.step);
        this.goToStep(step);
      });
    }

    const compareCheckbox = stepContent.querySelector(`#compare-${gasInfo.id}`);
    if (compareCheckbox) {
      compareCheckbox.addEventListener('change', () => {
        if (!compareGroupId) return;
        if (compareCheckbox.checked) {
          if (this.compareGroupId && this.compareGroupId !== compareGroupId) {
            this.compareSelection.clear();
          }
          this.compareGroupId = compareGroupId;
          this.compareSelection.add(gasInfo.id);
        } else {
          this.compareSelection.delete(gasInfo.id);
          if (!this.compareSelection.size) {
            this.compareGroupId = null;
          }
        }
        this.renderStep5();
      });
    }

    this.currentStep = 5;
    this.updateProgress();
  }

  /**
   * Рендер формы редактирования карточек газов
   */
  renderEditorPanel() {
    const editorContent = document.getElementById('editor-content');
    if (!editorContent) return;

    const t = window.t || ((key) => key);
    const lang = (window.getLang ? window.getLang() : 'ru').toLowerCase();
    const gasList = this.calculator.getAllGasesList();
    if (!gasList.length) {
      editorContent.innerHTML = `<p class="text-muted mb-0">${t('editor.noGases')}</p>`;
      return;
    }

    if (!this.editorSelectedGasId) {
      this.editorSelectedGasId = gasList[0].id;
    }

    const selectedGasId = this.editorSelectedGasId;
    const gasInfo = this.calculator.getGasInfoById(selectedGasId);
    const group = this.calculator.getCriteriaGroupByGasId(selectedGasId);
    const groupId = group?.id || '';
    const criteria = group?.criteria || [];
    const scores = gasCriteriaScores[selectedGasId] || {};

    const groupOptions = Object.keys(criteriaGroups || {}).map(key => {
      const isSelected = key === groupId ? 'selected' : '';
      return `<option value="${key}" ${isSelected}>${key}</option>`;
    }).join('');

    const sortedGasList = gasList.slice().sort((a, b) => {
    return this.getLocalizedText(a.name, { type: 'gas-name', gasId: a.id })
      .localeCompare(this.getLocalizedText(b.name, { type: 'gas-name', gasId: b.id }), 'ru');
    });
    const gasOptions = sortedGasList.map(item => {
      const isSelected = item.id === selectedGasId ? 'selected' : '';
    return `<option value="${item.id}" ${isSelected}>${this.getLocalizedText(item.name, { type: 'gas-name', gasId: item.id })}</option>`;
    }).join('');

    const isoShort = gasInfo?.isoStandard?.replace('ISO EN 14175: ', '') || '';
    const isoFull = gasInfo?.isoStandardFull || '';
    const applicationText = this.getLocalizedText(gasInfo?.application, {
      type: 'application',
      gasId: gasInfo?.id || 'unknown'
    });

    editorContent.innerHTML = `
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">${t('editor.gas')}</label>
          <select class="form-select form-select-sm" id="editor-gas-select">
            ${gasOptions}
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label">${t('editor.group')}</label>
          <select class="form-select form-select-sm" id="editor-group-select">
            ${groupOptions}
          </select>
        </div>
      </div>

      <div class="row g-3 mt-1">
        <div class="col-md-6">
          <label class="form-label">${t('editor.isoShort')}</label>
          <input class="form-control form-control-sm" id="editor-iso-short" value="${isoShort}">
        </div>
        <div class="col-md-6">
          <label class="form-label">${t('editor.isoFull')}</label>
          <input class="form-control form-control-sm" id="editor-iso-full" value="${isoFull}">
        </div>
      </div>

      <div class="mt-3">
        <label class="form-label">${t('editor.application')} (${lang.toUpperCase()})</label>
        <textarea class="form-control form-control-sm" id="editor-application" rows="3">${applicationText}</textarea>
      </div>

      <div class="mt-4">
        <h6>${t('editor.criteriaGroup')}</h6>
        <div class="table-responsive">
          <table class="table table-sm align-middle">
            <thead>
              <tr>
                <th style="width: 25%">${t('editor.criteriaId')}</th>
                <th>${t('editor.criteriaLabel')}</th>
                <th style="width: 180px"></th>
              </tr>
            </thead>
            <tbody>
              ${criteria.map((item, index) => `
                <tr data-criterion-index="${index}">
                  <td><input class="form-control form-control-sm criterion-id" value="${item.id}"></td>
                  <td><input class="form-control form-control-sm criterion-label" value="${this.getLocalizedText(item.label, { type: 'criteria-label', gasId: selectedGasId, criterionId: item.id })}"></td>
                  <td>
                    <button class="btn btn-sm btn-primary save-criterion">${t('editor.save')}</button>
                    <button class="btn btn-sm btn-outline-danger ms-2 remove-criterion">${t('editor.remove')}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="row g-2">
          <div class="col-md-4">
            <input class="form-control form-control-sm" id="new-criterion-id" placeholder="${t('editor.newCriterionId')}">
          </div>
          <div class="col-md-6">
            <input class="form-control form-control-sm" id="new-criterion-label" placeholder="${t('editor.newCriterionLabel')}">
          </div>
          <div class="col-md-2">
            <button class="btn btn-sm btn-success w-100" id="add-criterion">${t('editor.add')}</button>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <h6>${t('editor.scores')}</h6>
        <div class="row g-3">
          ${criteria.map(item => `
            <div class="col-md-6">
              <label class="form-label">${this.getLocalizedText(item.label, { type: 'criteria-label', gasId: selectedGasId, criterionId: item.id })}</label>
              <input class="form-control form-control-sm criterion-score" data-criterion-id="${item.id}" type="number" min="1" max="5" step="0.1" value="${scores[item.id] ?? this.defaultScore}">
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const gasSelect = editorContent.querySelector('#editor-gas-select');
    if (gasSelect) {
      gasSelect.addEventListener('change', () => {
        this.editorSelectedGasId = gasSelect.value;
        this.saveEditorState();
        this.renderEditorPanel();
      });
    }

    const groupSelect = editorContent.querySelector('#editor-group-select');
    if (groupSelect) {
      groupSelect.addEventListener('change', () => {
        const newGroupId = groupSelect.value;
        if (!newGroupId || !criteriaGroups[newGroupId]) return;
        Object.values(criteriaGroups).forEach(groupItem => {
          groupItem.gasIds = groupItem.gasIds.filter(id => id !== selectedGasId);
        });
        if (!criteriaGroups[newGroupId].gasIds.includes(selectedGasId)) {
          criteriaGroups[newGroupId].gasIds.push(selectedGasId);
        }
        const newCriteria = criteriaGroups[newGroupId].criteria || [];
        const updatedScores = gasCriteriaScores[selectedGasId] || {};
        const validIds = newCriteria.map(item => item.id);
        Object.keys(updatedScores).forEach(key => {
          if (!validIds.includes(key)) {
            delete updatedScores[key];
          }
        });
        newCriteria.forEach(item => {
          if (typeof updatedScores[item.id] !== 'number') {
            updatedScores[item.id] = this.defaultScore;
          }
        });
        gasCriteriaScores[selectedGasId] = updatedScores;
        this.saveEditorState();
        this.renderEditorPanel();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    }

    const isoShortInput = editorContent.querySelector('#editor-iso-short');
    if (isoShortInput) {
      isoShortInput.addEventListener('input', () => {
        if (!gasProperties[selectedGasId]) return;
        const value = isoShortInput.value.trim();
        const normalized = value.toUpperCase().includes('ISO EN 14175')
          ? value
          : `ISO EN 14175: ${value}`;
        gasProperties[selectedGasId].isoStandard = normalized;
        this.saveEditorState();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    }

    const isoFullInput = editorContent.querySelector('#editor-iso-full');
    if (isoFullInput) {
      isoFullInput.addEventListener('input', () => {
        if (!gasProperties[selectedGasId]) return;
        gasProperties[selectedGasId].isoStandardFull = isoFullInput.value;
        this.saveEditorState();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    }

    const applicationInput = editorContent.querySelector('#editor-application');
    if (applicationInput) {
      applicationInput.addEventListener('input', () => {
        if (!gasProperties[selectedGasId]) return;
        const current = gasProperties[selectedGasId].application;
        if (!current || typeof current === 'string') {
          gasProperties[selectedGasId].application = { ru: current || '' };
        }
        gasProperties[selectedGasId].application[lang] = applicationInput.value;
        this.saveEditorState();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    }

    editorContent.querySelectorAll('.save-criterion').forEach(button => {
      button.addEventListener('click', () => {
        const row = button.closest('tr');
        const index = Number(row?.dataset?.criterionIndex ?? -1);
        if (index < 0 || !criteria[index]) return;
        const newId = row.querySelector('.criterion-id')?.value.trim();
        const newLabel = row.querySelector('.criterion-label')?.value.trim();
        if (!newId || !newLabel) return;
        const existing = criteria.find(item => item.id === newId);
        if (existing && existing.id !== criteria[index].id) {
          window.alert(t('alert.duplicateCriterionId'));
          return;
        }
        const oldId = criteria[index].id;
        criteria[index].id = newId;
        const currentLabel = criteria[index].label;
        if (!currentLabel || typeof currentLabel === 'string') {
          criteria[index].label = { ru: currentLabel || '' };
        }
        const lang = (window.getLang ? window.getLang() : 'ru').toLowerCase();
        criteria[index].label[lang] = newLabel;
        if (newId !== oldId) {
          (criteriaGroups[groupId]?.gasIds || []).forEach(gasId => {
            const scoresMap = gasCriteriaScores[gasId] || {};
            if (typeof scoresMap[oldId] === 'number') {
              scoresMap[newId] = scoresMap[oldId];
              delete scoresMap[oldId];
            } else if (typeof scoresMap[newId] !== 'number') {
              scoresMap[newId] = this.defaultScore;
            }
            gasCriteriaScores[gasId] = scoresMap;
          });
        }
        this.saveEditorState();
        this.renderEditorPanel();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    });

    editorContent.querySelectorAll('.remove-criterion').forEach(button => {
      button.addEventListener('click', () => {
        const row = button.closest('tr');
        const index = Number(row?.dataset?.criterionIndex ?? -1);
        if (index < 0 || !criteria[index]) return;
        const removedId = criteria[index].id;
        criteria.splice(index, 1);
        (criteriaGroups[groupId]?.gasIds || []).forEach(gasId => {
          const scoresMap = gasCriteriaScores[gasId] || {};
          delete scoresMap[removedId];
          gasCriteriaScores[gasId] = scoresMap;
        });
        this.saveEditorState();
        this.renderEditorPanel();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    });

    const addCriterionButton = editorContent.querySelector('#add-criterion');
    if (addCriterionButton) {
      addCriterionButton.addEventListener('click', () => {
        const newIdInput = editorContent.querySelector('#new-criterion-id');
        const newLabelInput = editorContent.querySelector('#new-criterion-label');
        const newId = newIdInput?.value.trim();
        const newLabel = newLabelInput?.value.trim();
        if (!newId || !newLabel) return;
        if (criteria.find(item => item.id === newId)) {
          window.alert(t('alert.duplicateCriterionId'));
          return;
        }
        const lang = (window.getLang ? window.getLang() : 'ru').toLowerCase();
        criteria.push({ id: newId, label: { [lang]: newLabel } });
        (criteriaGroups[groupId]?.gasIds || []).forEach(gasId => {
          const scoresMap = gasCriteriaScores[gasId] || {};
          scoresMap[newId] = this.defaultScore;
          gasCriteriaScores[gasId] = scoresMap;
        });
        this.saveEditorState();
        if (newIdInput) newIdInput.value = '';
        if (newLabelInput) newLabelInput.value = '';
        this.renderEditorPanel();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    }

    editorContent.querySelectorAll('.criterion-score').forEach(input => {
      input.addEventListener('input', () => {
        const criterionId = input.dataset.criterionId;
        if (!criterionId) return;
        const raw = Number.parseFloat(input.value);
        if (Number.isNaN(raw)) return;
        const clamped = Math.min(5, Math.max(1, raw));
        if (!gasCriteriaScores[selectedGasId]) {
          gasCriteriaScores[selectedGasId] = {};
        }
        gasCriteriaScores[selectedGasId][criterionId] = clamped;
        this.saveEditorState();
        if (this.calculator.selectedGas === selectedGasId) {
          this.renderStep5();
        }
      });
    });

  }

  saveEditorState() {
    try {
      const payload = {
        editorSelectedGasId: this.editorSelectedGasId || null,
        criteriaGroups,
        gasCriteriaScores,
        gasProperties
      };
      this.setStorageItem(this.storageKey, JSON.stringify(payload));
    } catch (error) {
      console.warn('Не удалось сохранить состояние редактора', error);
    }
  }

  loadEditorState() {
    try {
      const raw = this.getStorageItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const isPlainObject = (value) => (
        value !== null && typeof value === 'object' && !Array.isArray(value)
      );
      if (!isPlainObject(parsed)) return;
      const mergeLocalized = (baseValue, overrideValue) => {
        if (overrideValue === undefined || overrideValue === null) return baseValue;
        if (typeof overrideValue === 'string') {
          if (baseValue && typeof baseValue === 'object') {
            return { ...baseValue, ru: overrideValue };
          }
          return overrideValue;
        }
        if (overrideValue && typeof overrideValue === 'object') {
          if (baseValue && typeof baseValue === 'object') {
            return { ...baseValue, ...overrideValue };
          }
          return overrideValue;
        }
        return overrideValue;
      };

      if (isPlainObject(parsed.criteriaGroups)) {
        Object.keys(parsed.criteriaGroups).forEach(groupId => {
          const savedGroup = parsed.criteriaGroups[groupId];
          if (!isPlainObject(savedGroup)) return;
          const baseGroup = criteriaGroups[groupId] || { gasIds: [], criteria: [] };
          const mergedGroup = { ...baseGroup };
          if (Array.isArray(savedGroup?.gasIds)) {
            mergedGroup.gasIds = savedGroup.gasIds.slice();
          }
          if (Array.isArray(savedGroup?.criteria)) {
            const byId = new Map();
            (baseGroup.criteria || []).forEach(item => byId.set(item.id, { ...item }));
            savedGroup.criteria.forEach(item => {
              if (!item?.id) return;
              const existing = byId.get(item.id) || { id: item.id };
              const mergedLabel = mergeLocalized(existing.label, item.label);
              byId.set(item.id, { ...existing, ...item, label: mergedLabel });
            });
            mergedGroup.criteria = Array.from(byId.values());
          }
          criteriaGroups[groupId] = mergedGroup;
        });
      }

      if (isPlainObject(parsed.gasCriteriaScores)) {
        Object.assign(gasCriteriaScores, parsed.gasCriteriaScores);
      }

      if (isPlainObject(parsed.gasProperties)) {
        Object.keys(parsed.gasProperties).forEach(gasId => {
          const saved = parsed.gasProperties[gasId];
          if (!isPlainObject(saved)) return;
          const base = gasProperties[gasId] || {};
          const merged = { ...base, ...saved };
          merged.application = mergeLocalized(base.application, saved?.application);
          merged.isoStandardFull = saved?.isoStandardFull ?? base.isoStandardFull;
          merged.isoStandard = saved?.isoStandard ?? base.isoStandard;
          gasProperties[gasId] = merged;
        });
      }
      if (typeof parsed?.editorSelectedGasId === 'string') {
        this.editorSelectedGasId = parsed.editorSelectedGasId;
      }
    } catch (error) {
      console.warn('Не удалось загрузить состояние редактора', error);
    }
  }

  recordMissingTranslation(context, lang) {
    const type = context?.type || 'unknown';
    const id = context?.gasId || 'unknown';
    const criterion = context?.criterionId ? `:${context.criterionId}` : '';
    const key = `${type}:${id}${criterion}:${lang}`;
    if (this.missingTranslations.has(key)) return;
    this.missingTranslations.add(key);
    console.warn('Отсутствует перевод', { type, id, lang });
  }

  getLocalizedText(value, context) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    const lang = (window.getLang ? window.getLang() : 'ru').toLowerCase();
    if (value[lang]) return value[lang];
    if (value.ru) {
      if (context) {
        this.recordMissingTranslation(context, lang);
      }
      return value.ru;
    }
    const first = Object.values(value)[0];
    return typeof first === 'string' ? first : '';
  }

  /**
   * Переход к определенному шагу
   */
  goToStep(step) {
    if (step < 1 || step > 5) return;

    switch(step) {
      case 1:
        this.calculator.reset();
        this.renderStep1();
        break;
      case 2:
        if (this.calculator.selectedMaterial) {
          this.renderStep2();
        }
        break;
      case 3:
        if (this.calculator.selectedMaterial && this.calculator.selectedProcess) {
          this.renderStep3();
        }
        break;
      case 4:
        if (this.calculator.selectedMaterial && this.calculator.selectedProcess && this.calculator.selectedThickness) {
          this.renderStep4();
        }
        break;
      case 5:
        if (this.calculator.selectedMaterial && this.calculator.selectedProcess && this.calculator.selectedThickness && this.calculator.selectedGas) {
          this.renderStep5();
        }
        break;
    }
  }

  /**
   * Сброс калькулятора
   */
  reset() {
    this.calculator.reset();
    this.compareSelection.clear();
    this.compareGroupId = null;
    this.renderStep1();
  }
}

