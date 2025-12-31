const loginForm =document.querySelector('.loginForm')

loginForm.addEventListener('submit', (e) => {
    e.preventDefault()
    let email = loginForm.emailInput.value
    let password = loginForm.password.value
    console.log(email, password);
    

})