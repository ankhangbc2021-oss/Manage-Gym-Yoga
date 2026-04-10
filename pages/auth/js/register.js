let users = JSON.parse(localStorage.getItem("users")) || [];

let productForm = document.getElementById('product-form');

 const checkValue = (input,mes) => {
    if (!input.value.trim()) {
        input.style.border = "1px solid red"
        input.nextElementSibling.textContent = mes;
    }else{
        input.nextElementSibling.textContent = "";
    }
 };

productForm.addEventListener('submit',(e) => {
    e.preventDefault();

    const fullnameInput = document.getElementById('product-name');
    const emailInput = document.getElementById('product-email');
    const phoneInput = document.getElementById('product-phone');
    const passwordInput = document.getElementById('product-password');
    const veryPasswordInput = document.getElementById('product-veryPassword');

    const fullname = fullnameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value.trim();
    const veryPassword = veryPasswordInput.value.trim();

    [fullnameInput, emailInput, phoneInput, passwordInput, veryPasswordInput]
    .forEach(input => input.style.border = "1px solid #D1D5DB");

    checkValue(fullnameInput,"Bạn chưa nhập tên");
    checkValue(emailInput,"Bạn chưa nhập email");
    checkValue(phoneInput,"Bạn chưa nhập số điện thoại");
    checkValue(passwordInput,"Bạn chưa nhập mật khẩu");
    checkValue(veryPasswordInput,"Vui lòng xác nhận mật khẩu");

    if (!fullname || !email || !phone || !password || !veryPassword){
        return;
    }

    if (password !== veryPassword){
        passwordInput.style.border = "1px solid red";
        veryPasswordInput.style.border = "1px solid red";
        veryPasswordInput.nextElementSibling.textContent = "Mật khẩu không khớp";
        return;
    }else{
        veryPasswordInput.nextElementSibling.textContent = ""
    }

    if (password.length < 8) {
        passwordInput.style.border = "1px solid red"
        passwordInput.nextElementSibling.textContent = "Bạn phải nhập từ 8 ký tự";
        return;
    }else {
        passwordInput.nextElementSibling.textContent = "";
    }

    const checkEmail = users.find(u => u.email === email);
    if (checkEmail){
        emailInput.style.border = "1px solid red"
        emailInput.nextElementSibling.textContent = "Email đã tồn tại";
        return;
    }else {
        emailInput.nextElementSibling.textContent = "";
    }

    let id = (users.length === 0) ? 1 : Math.max(...users.map(p => p.id)) + 1;

    let newUser = {
        id,
        email,
        password,
        fullname,
        phone,
        role: "user",
        createAt: new Date().toLocaleDateString('vi-VN')
    };

    users.push(newUser);
    localStorage.setItem("users",JSON.stringify(users));

    alert("Đăng ký thành công");

    productForm.reset();
    location.href = "./login.html";
});