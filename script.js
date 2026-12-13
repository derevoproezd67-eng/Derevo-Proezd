let a = ()=> {
    fetch('https://6b1e9e4f7933f61bef1c1e6b.mockapi.io/User',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })
}

let email = document.querySelector('#email');
let password = document.querySelector('#password');