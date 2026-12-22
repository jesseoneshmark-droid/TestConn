class GenericGraphingPage {
  // Page elements - selectors for the QueryBuilder component
  elements = {
    // Main component elements  
    queryFiltersTab: () => cy.contains('Filters'), 
    queryBuilderContainer: () => cy.get('.query-builder'), // Updated selector
    builderRules: () => cy.get('.rule'),
    
    // Field dropdowns and controls
    fieldDropdown: () => cy.get('.rule--field .w-96'),
    operatorDropdown: () => cy.get('.ant-input ant-input-sm'),
    valueInput: () => cy.get('.ant-input'),
    kpiDropDown: () => cy.get(':nth-child(2) > .two > :nth-child(1) > #kpiSelectionOption'),
    kpiDropDownOptions: () => cy.contains('ECDS Record Count'), 
    // Query builder actions
    addRuleButton: () => cy.contains('Add rule'),
    addGroupButton: () => cy.get('button[title="Add group"]'),
    deleteRuleButton: () => cy.get('button[title="Delete"]'),
    
    // Configuration controls
    timeFrameDropdown: () => cy.get('label:contains("TimeFrame")').parent().find('div[class*="css"]'),
    maxRecordsInput: () => cy.get('label:contains("Max Records")').parent().find('input'),
    dateRangePicker: () => cy.get('.ant-picker-range'),
    
    // Action buttons
    getGenerateChartButton: () => cy.get('button:contains("Generate Chart")'),
    
    // Error messages
    errorMessage: () => cy.get('.ui.message.warning'),
  };

  // Navigation
  visitGenericGraphingScreen() {
    cy.visit('/GenericGraphing');
    cy.wait(1000)
    cy.url().should('include', '/GenericGraphing')
    return this;
  }

  // Actions
  selectField(fieldName) {
    this.elements.fieldDropdown().click();
    cy.get(`div[role="option"]:contains("${fieldName}")`).click();
    return this;
  }

  selectOperator(operator) {
    this.elements.operatorDropdown().click();
    cy.get(`div[role="option"]:contains("${operator}")`).click();
    return this;
  }

  enterValue(value) {
    this.elements.valueInput().clear().type(value);
    return this;
  }

  addRule() {
    this.elements.addRuleButton().click();
    return this;
  }

  addGroup() {
    this.elements.addGroupButton().click();
    return this;
  }

  deleteRule() {
    this.elements.deleteRuleButton().click();
    return this;
  }

  selectTimeFrame(timeFrame) {
    this.elements.timeFrameDropdown().click();
    cy.get(`div[role="option"]:contains("${timeFrame}")`).click();
    return this;
  }

  setMaxRecords(value) {
    this.elements.maxRecordsInput().clear().type(value);
    return this;
  }

  selectDateRange(startDate, endDate) {
    this.elements.dateRangePicker().click();
    // Enter start date
    cy.get('.ant-picker-input input').eq(0).clear().type(startDate);
    // Enter end date
    cy.get('.ant-picker-input input').eq(1).clear().type(endDate);
    // Click OK
    cy.get('.ant-picker-ok button').click();
    return this;
  }

  clickGetData() {
    this.elements.getGenerateChartButton().click();
    return this;
  }

  // Assertions
  verifyQueryBuilderIsVisible() {
    this.elements.queryBuilderContainer().should('be.visible');
    return this;
  }

  verifyFieldSelected(fieldName) {
    this.elements.fieldDropdown().should('contain', fieldName);
    return this;
  }
  selectKPIOption(kpiName){
    this.elements.kpiDropDown().click()
    this.elements.kpiDropDownOptions().click();
    this.elements.kpiDropDown().click()
    return this;
  }
  verifyMaxRecordsError(errorMessage) {
    this.elements.errorMessage().should('contain', errorMessage);
    return this;
  }

  verifyGenerateChartButtonEnabled() {
    this.elements.getGenerateChartButton().should('not.be.disabled');
    return this;
  }

  verifyGetDataButtonDisabled() {
    this.elements.getDataButton().should('be.disabled');
    return this;
  }
}

export default new GenericGraphingPage();