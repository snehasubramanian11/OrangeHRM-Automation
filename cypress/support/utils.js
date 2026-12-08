
export function generateRandomNumber() {

    return Math.floor(Math.random() * 1000000);

}

export function generateRandomName() {

    return `Employee_${generateRandomNumber()}`;

}

export function generateRandomEmail() {

    return `employee_${generateRandomNumber()}@test.com`;

}

export function generateRandomDepartment() {

    return `Department_${generateRandomNumber()}`;

}

export function generateEmployeeData() {

    const number = generateRandomNumber();

    return {

        firstName: `Employee${number}`,

        middleName: 'QA',

        lastName: 'Tester',

        email: `employee${number}@test.com`

    };

}
