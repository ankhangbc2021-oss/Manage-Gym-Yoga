const pageLogin = "./pages/auth/login.html";
const pageBooking = "./pages/booking/schedule.html";
const pageAdmin = "./pages/admin/dashboard.html"

const currUser = JSON.parse(localStorage.getItem("currUser")) || null;
const classes = JSON.parse(localStorage.getItem('classes'));

const btnLogin = document.getElementById('btn-login');
const controlAdd = document.getElementById('control');
const cardsBox = document.getElementById('cards-box');

if (currUser && currUser.role === 'admin') {
    controlAdd.textContent = 'Quản lý Admin';

    controlAdd.addEventListener('click',(e) => {
        location.href = pageAdmin;
    })
}else {
    controlAdd.textContent = 'Lịch tập';
    controlAdd.addEventListener('click',(e) => {
        location.href = pageBooking;
    })
}

if (currUser) {
    btnLogin.textContent = "Đăng xuất";
    controlAdd.nextElementSibling.textContent="Xin chào, " + currUser.fullname;
}else {
    btnLogin.textContent = "Đăng nhập";
    controlAdd.nextElementSibling.textContent="";
}

btnLogin.addEventListener ('click', (e) => {
    e.preventDefault();

    if (localStorage.getItem('currUser')){
        localStorage.removeItem('currUser');
    }
    location.href = pageLogin;
})

const jsGopageBooking = () => {
    if (localStorage.getItem("currUser")) {
        location.href = pageBooking;
    } else {
        location.href = pageLogin;
    }
}

const renderBoxContent = () => {
    cardsBox.innerHTML = "";

    let lish = classes.map((c) => {
        return`
        <div class="card">
            <img src="${c.image}" alt="${c.name}" width="600" height="360">
            <div class="card-body">
                <h3>${c.name}</h3>
                <p class="card-desc">${c.description}</p>
                <button type="button" onclick="jsGopageBooking()" class="btn-primary js-go-booking">Đặt lịch</button>
            </div>
        </div>`
    }).join("");

    cardsBox.innerHTML = lish;
}
renderBoxContent();