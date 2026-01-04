function validate(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = documentELementById('age').value;
    const msgBox = documentElementById('message');

    let message = '';

    if (email === '') {
        message = 'Enter an email.';
        msgBox.style.color = 'red';
    } else if (pass ==='') {
        message = 'Enter a password.';
        msgBox.style.color = 'red';

    } else if (age === ''){
        message = 'Enter your age.';
        msgBox.style.color = 'red';
    } else {
        message = 'Login succesful!';
        msgBox.style.color = 'green';
    }
    msgBox.innerText = message;
}