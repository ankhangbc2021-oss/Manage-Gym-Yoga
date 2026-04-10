let users = JSON.parse(localStorage.getItem("users")) || [];

const adminExist = users.find(u => u.role === "admin");

if (!adminExist) {
    const adminAccout = {
        id: 1,
        email: "admin@gmail.com",
        password: "12345678",
        fullname: "Admin",
        phone: "00000000",
        role: "admin",
        createAt: "4/3/2026"
    }

    users.push (adminAccout);
    localStorage.setItem("users", JSON.stringify(users));

    users = JSON.parse(localStorage.getItem("users"));
}

let productForm = document.getElementById('product-form');

productForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('product-email');
    const passwordInput = document.getElementById('product-password');

    const email = document.getElementById('product-email').value.trim();
    const password = document.getElementById('product-password').value.trim();
    

    [emailInput, passwordInput].forEach(input => input.style.border = "1px solid #D1D5DB");
    
    if (!email) {
        emailInput.style.border = "1px solid red";
        emailInput.nextElementSibling.textContent = "Email không để trống";
    }else{
        emailInput.nextElementSibling.textContent ="";
    }

    if (!password) {
        passwordInput.style.border = "1px solid red";
        passwordInput.nextElementSibling.textContent = "Mật khẩu không được để trống";
        return;
    }else {
        passwordInput.nextElementSibling.textContent = "";
    }

    const checkEmail = users.find(u => u.email === email);

    if (!checkEmail){
        emailInput.style.border = "1px solid red";
        emailInput.nextElementSibling.textContent = "Email không tồn tại";
        return;
    }

    if (checkEmail.password !== password){
        passwordInput.style.border = "1px solid red";
        passwordInput.nextElementSibling.textContent = "Mật khẩu không đúng";
        return;
    }
    localStorage.removeItem('currUser');
    
    localStorage.setItem("currUser",JSON.stringify(checkEmail));

    if (checkEmail.role === "admin"){
        location.href = "../../index.html";
    }else{
        location.href = "../../index.html";
    }
})
