// Intended: Check whether a user is old enough to register.
// Users aged 18 or older should be allowed to register.

function canRegister(age) {
    if (age >= 18) {
        return true;
    }

    return false;
}

const applicants = [16, 17, 18, 19, 25];

for (const age of applicants) {
    if (canRegister(age)) {
        console.log(`Age ${age}: registration allowed`);
    } else {
        console.log(`Age ${age}: registration denied`);
    }
}
