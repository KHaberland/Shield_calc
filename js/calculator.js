/**
 * Бизнес-логика калькулятора
 * Фильтрация, валидация, получение данных
 */

class Calculator {
  constructor() {
    this.selectedMaterial = null;
    this.selectedProcess = null;
    this.selectedThickness = null;
    this.selectedGas = null;
  }

  /**
   * Получить список всех материалов
   */
  getMaterials() {
    return Object.values(materials);
  }

  /**
   * Выбрать материал
   */
  selectMaterial(materialId) {
    if (materials[materialId]) {
      this.selectedMaterial = materialId;
      this.selectedProcess = null; // Сброс процесса при смене материала
      this.selectedThickness = null; // Сброс толщины при смене материала
      this.selectedGas = null; // Сброс газа при смене материала
      return true;
    }
    return false;
  }

  /**
   * Получить доступные процессы для выбранного материала
   */
  getAvailableProcesses() {
    if (!this.selectedMaterial) {
      return [];
    }
    const material = materials[this.selectedMaterial];
    return material ? material.processes : [];
  }

  /**
   * Выбрать процесс
   */
  selectProcess(process) {
    const availableProcesses = this.getAvailableProcesses();
    if (availableProcesses.includes(process)) {
      this.selectedProcess = process;
      this.selectedThickness = null; // Сброс толщины при смене процесса
      this.selectedGas = null; // Сброс газа при смене процесса
      return true;
    }
    return false;
  }

  /**
   * Получить доступные толщины для выбранной комбинации материал + процесс
   */
  getAvailableThicknesses() {
    if (!this.selectedMaterial || !this.selectedProcess) {
      return [];
    }
    const materialThicknesses = thicknessOptions[this.selectedMaterial];
    if (!materialThicknesses) {
      return [];
    }
    return materialThicknesses[this.selectedProcess] || [];
  }

  /**
   * Выбрать толщину
   */
  selectThickness(thicknessId) {
    const availableThicknesses = this.getAvailableThicknesses();
    const thickness = availableThicknesses.find(option => option.id === thicknessId);
    if (thickness) {
      this.selectedThickness = thicknessId;
      this.selectedGas = null; // Сброс газа при смене толщины
      return true;
    }
    return false;
  }

  /**
   * Получить доступные газы для выбранной комбинации материал + процесс + толщина
   */
  getAvailableGases() {
    if (!this.selectedMaterial || !this.selectedProcess || !this.selectedThickness) {
      return [];
    }
    const materialGases = gases[this.selectedMaterial];
    if (!materialGases) {
      return [];
    }
    const processGases = materialGases[this.selectedProcess];
    if (!processGases) {
      return [];
    }
    return processGases[this.selectedThickness] || [];
  }

  /**
   * Выбрать газ
   */
  selectGas(gasId) {
    const availableGases = this.getAvailableGases();
    const gas = availableGases.find(g => g.id === gasId);
    if (gas) {
      this.selectedGas = gasId;
      return true;
    }
    return false;
  }

  /**
   * Получить информацию о выбранном газе
   */
  getGasInfo() {
    if (!this.selectedGas) {
      return null;
    }
    const properties = gasProperties[this.selectedGas];
    if (!properties) {
      return null;
    }

    const availableGases = this.getAvailableGases();
    const gas = availableGases.find(g => g.id === this.selectedGas);
    const availableThicknesses = this.getAvailableThicknesses();
    const thicknessIds = availableThicknesses
      .map(option => option.id)
      .filter(thicknessId => {
        const processGases = gases[this.selectedMaterial]?.[this.selectedProcess];
        const thicknessGases = processGases?.[thicknessId] || [];
        return thicknessGases.some(item => item.id === this.selectedGas);
      });

    return {
      id: this.selectedGas,
      name: gas ? gas.name : '',
      ...properties,
      recommendedThickness: thicknessIds.length > 0 ? thicknessIds : properties.recommendedThickness
    };
  }

  /**
   * Получить информацию о газе по идентификатору (без выбора)
   */
  getGasInfoById(gasId) {
    if (!gasId) return null;
    const properties = gasProperties[gasId];
    if (!properties) return null;
    let name = '';
    Object.values(gases || {}).forEach(materialGroup => {
      Object.values(materialGroup || {}).forEach(processGroup => {
        if (Array.isArray(processGroup)) {
          const found = processGroup.find(item => item.id === gasId);
          if (found) name = found.name;
        } else if (processGroup && typeof processGroup === 'object') {
          Object.values(processGroup).forEach(list => {
            const found = (list || []).find(item => item.id === gasId);
            if (found) name = found.name;
          });
        }
      });
    });
    return {
      id: gasId,
      name,
      ...properties
    };
  }

  /**
   * Получить группу критериев для газа
   */
  getCriteriaGroupByGasId(gasId) {
    const entries = Object.entries(criteriaGroups || {});
    for (const [groupId, group] of entries) {
      if (group.gasIds && group.gasIds.includes(gasId)) {
        return { id: groupId, ...group };
      }
    }
    return null;
  }

  /**
   * Получить критерии и оценки для газа
   */
  getCriteriaForGas(gasId) {
    const group = this.getCriteriaGroupByGasId(gasId);
    if (!group) {
      return null;
    }
    const scores = gasCriteriaScores[gasId] || {};
    return {
      groupId: group.id,
      criteria: group.criteria || [],
      scores
    };
  }

  /**
   * Получить средний балл по критериям
   */
  getCriteriaAverageScore(gasId) {
    const criteriaData = this.getCriteriaForGas(gasId);
    if (!criteriaData || !criteriaData.criteria.length) {
      return null;
    }
    const values = criteriaData.criteria
      .map(item => criteriaData.scores[item.id])
      .filter(value => typeof value === 'number');
    if (!values.length) {
      return null;
    }
    const sum = values.reduce((acc, value) => acc + value, 0);
    return Math.round((sum / values.length) * 10) / 10;
  }

  /**
   * Получить список всех газов (id + name)
   */
  getAllGasesList() {
    const list = [];
    Object.values(gases || {}).forEach(materialGroup => {
      Object.values(materialGroup || {}).forEach(processGroup => {
        if (Array.isArray(processGroup)) {
          processGroup.forEach(item => list.push({ id: item.id, name: item.name }));
        } else if (processGroup && typeof processGroup === 'object') {
          Object.values(processGroup).forEach(items => {
            (items || []).forEach(item => list.push({ id: item.id, name: item.name }));
          });
        }
      });
    });
    const uniqueMap = new Map();
    list.forEach(item => {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
      }
    });
    return Array.from(uniqueMap.values());
  }

  /**
   * Проверить, требуется ли защита корня шва
   */
  isRootProtectionRequired() {
    return this.selectedMaterial === 'cr-ni-steel' && this.selectedProcess === 'TIG';
  }

  /**
   * Получить газы для защиты корня шва
   */
  getRootProtectionGases() {
    if (this.isRootProtectionRequired()) {
      return rootProtectionGases;
    }
    return [];
  }

  /**
   * Получить предупреждение о защите корня шва
   */
  getRootProtectionWarning() {
    if (this.isRootProtectionRequired()) {
      return rootProtectionWarning;
    }
    return null;
  }

  /**
   * Получить текстовое описание характеристики
   */
  getPropertyLabel(property, value) {
    return propertyLabels[property] && propertyLabels[property][value] 
      ? propertyLabels[property][value] 
      : value;
  }

  /**
   * Сброс всех выборов
   */
  reset() {
    this.selectedMaterial = null;
    this.selectedProcess = null;
    this.selectedThickness = null;
    this.selectedGas = null;
  }

  /**
   * Получить текущее состояние
   */
  getState() {
    return {
      material: this.selectedMaterial,
      process: this.selectedProcess,
      thickness: this.selectedThickness,
      gas: this.selectedGas
    };
  }

  /**
   * Получить человекочитаемое название толщины
   */
  getThicknessLabel(thicknessId) {
    const availableThicknesses = this.getAvailableThicknesses();
    const option = availableThicknesses.find(item => item.id === thicknessId);
    return option ? option.label : thicknessId;
  }
}

