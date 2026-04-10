const pageLogin = "./pages/auth/login.html";
const pageBooking = "./pages/booking/schedule.html";
const pageAdmin = "./pages/admin/dashboard.html"

const currUser = JSON.parse(localStorage.getItem("currUser")) || null;

const btnLogin = document.getElementById('btn-login');
const controlAdd = document.getElementById('control');
const cardsBox = document.getElementById('cards-box');

let classes = JSON.parse(localStorage.getItem("classes")) || [];

if(!classes || classes.length === 0){
    let obj1 = {
        id: 1,
        name: "Gym",
        description: "Tập luyện với các thiết bị hiện đại",
        image: "https://t3.ftcdn.net/jpg/05/62/71/86/360_F_562718625_BM93noP9JDAR8kiBPfRy0h4WTvUwYXNH.jpg"
    };
    
    let obj2 = {
        id: 2,
        name: "Yoga",
        description: "Thư giãn và cân bằng tâm trí",
        image: "https://tse3.mm.bing.net/th/id/OIP.oZWUaxGGn8jMSXy7miD9-QHaDt?rs=1&pid=ImgDetMain&o=7&rm=3"
    };
    
    let obj3 = {
        id: 3,
        name: "Zumba",
        description: "Đốt cháy calories với những điệu nhảy sôi động",
        image: "https://planla.co/blog/content/images/2024/09/zum1.jpg"
    };
    
    classes.push(obj1, obj2, obj3);
    
    localStorage.setItem("classes", JSON.stringify(classes));

    classes = JSON.parse(localStorage.getItem('classes'));
}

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