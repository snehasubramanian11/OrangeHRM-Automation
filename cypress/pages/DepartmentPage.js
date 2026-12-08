class DepartmentPage {
    departmentNameField = 'input[placeholder="Type for hints..."]';
    descriptionField = 'textarea';
    enterDepartmentName(name) {
        cy.get(this.departmentNameField).clear().type(name);
    }
    enterDescription(description) {
        cy.get(this.descriptionField).clear().type(description);
    }
    addDepartment(name, description) {
        this.enterDepartmentName(name);
        this.enterDescription(description);
    }
}
export default DepartmentPage;