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


let schedule = JSON.parse(localStorage.getItem("schedule"));
const currUser = JSON.parse(localStorage.getItem("currUser"));
const users = JSON.parse(localStorage.getItem("users"));

if (!(currUser) || currUser.role !== "admin"){
    location.href = "../auth/login.html";
}

const btnLogout = document.getElementById('btn-logout');
const pageHome = document.getElementById('page-home');

const modal = document.getElementById('modal-services');
const textModal = document.getElementById('text-modal');
const servicesForm =  document.getElementById('services-form');

const nameServicesInput = document.getElementById('nameServices');
const noteInput = document.getElementById('note');
const UrlImgInput = document.getElementById('UrlImg');


const menuToggleBtn = document.getElementById('btn-menu-toggle');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');

const pageDashboard = document.getElementById('page-dashboard');
const adminClassBody = document.getElementById('admin-class-body');

const btnOpen = document.getElementById('btn-open');
const btnClose = document.getElementById('btn-close');
const btnSave = document.getElementById('btn-save');

let editId = null;

if (currUser){
    btnLogout.textContent = "";
    btnLogout.textContent = "Đăng xuất";
}else{
    btnLogout.textContent = "";
    btnLogout.textContent = "Đăng nhập";
}

btnLogout.addEventListener('click', (e) => {
    e.preventDefault();

    if (currUser) {
        localStorage.removeItem('currUser');
        location.href = "../../pages/auth/login.html";
    }else {
        location.href = "../../pages/auth/login.html";
    }
})

pageHome.addEventListener('click', (e) => {
    e.preventDefault();
    location.href = "../../index.html"
})

pageDashboard.addEventListener('click', (e) => {
    e.preventDefault();
    location.href = "../../pages/admin/dashboard.html"
})

menuToggleBtn.onclick = () => {
    document.body.classList.toggle('nav-open');
};

sidebarBackdrop.onclick = () => {
    document.body.classList.remove('nav-open');
};

const renderServices = () => {
    adminClassBody.innerHTML = "";

    classes.sort((a, b) => a.name.localeCompare(b.name));

    let lishClass = classes.map((c) => {
        return `<tr>
            <td>${c.name}</td>
            <td>${c.description}</td>
            <td><img src="${c.image}" alt="${c.name}"></td>
            <td>
                <button class="btn-edit" onclick="editClass(${c.id})">Sửa</button>
                <button class="btn-delete" onclick="deleteClass(${c.id})">Xóa</button>
            </td>
        </tr>`;
    }).join("");


    adminClassBody.innerHTML = lishClass;
}

renderServices();

btnOpen.addEventListener('click', (e) => {
    e.preventDefault();
    modal.style.display = "flex";
    textModal.textContent = "Thêm dịch vụ mới";
    btnSave.textContent = "Thêm";
})

btnClose.addEventListener('click', (e) => {
    e.preventDefault();

    [nameServicesInput, noteInput, UrlImgInput].forEach((input) => {
        input.style.border = "1px solid #D1D5DB"
        input.nextElementSibling.textContent = "";
    })

    modal.style.display = "none";
    servicesForm.reset();
})

const textError = (value, text) => {
    if(!value.value.trim()) {
        value.style.border = "1px solid red"
        value.nextElementSibling.textContent = text;
        return false;
    }else {
        value.nextElementSibling.textContent = "";
        value.style.border = "1px solid #D1D5DB"
        return true;
    }
}

const isImgURL = (url) => {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
}

servicesForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameServicesValue = nameServicesInput.value.trim();
    const noteValue = noteInput.value.trim();
    const UrlImgValue = UrlImgInput.value.trim();

    let isNameValid = textError(nameServicesInput, "Bạn chưa nhập tên dịch vụ");
    let isNoteValid = textError(noteInput, "Bạn chưa mô tả lớp học");
    let isImgValid = textError(UrlImgInput, "Bạn chưa gắn link hình ảnh cho lớp");
    
    if(!isImgValid || !isNoteValid || !isNameValid) return;
        
    if(!isImgURL(UrlImgValue)){
        UrlImgInput.nextElementSibling.textContent = "Link không hợp lệ vui lòng nhập lại";
        return;
    }

    if(editId) {
        let checkServices = classes.some((c) => 
            c.name.toLowerCase() === nameServicesValue.toLowerCase() 
            && c.id !== editId);
            
        if(checkServices) {
            nameServicesInput.nextElementSibling.textContent = "Lớp học này đã có";
            return;
        }
        let index = classes.findIndex((c) => c.id === editId);

        classes[index].name = nameServicesValue;
        classes[index].description = noteValue;
        classes[index].image = UrlImgValue;

        editId = null;
    }else{
        let checkServices = classes.some((c) => c.name.toLowerCase() === nameServicesValue.toLowerCase());
        if(checkServices) {
            nameServicesInput.nextElementSibling.textContent = "Lớp học này đã có";
            return;
        }
        let newClass = {
            id: Date.now(),
            name: nameServicesValue,
            description: noteValue,
            image: UrlImgValue,
        }
    
        classes.push(newClass);
    }

    
    localStorage.setItem('classes', JSON.stringify(classes));
    renderServices();
    modal.style.display = "none";
    servicesForm.reset();
})

const deleteClass = (id) => {
    const isConfirm = confirm("Bạn có muốn xóa dịch vụ này không?");

    if(!isConfirm) return;

    classes = classes.filter((c) => c.id !== id);
    localStorage.setItem('classes', JSON.stringify(classes));
    renderServices();
    alert("Đã xóa thành công");
}

const editClass = (id) => {
    modal.style.display = "flex";
    textModal.textContent = "Sửa dịch vụ";
    btnSave.textContent = "Lưu";

    let index = classes.findIndex((c) => c.id === id);
    if (index === -1) return;

    nameServicesInput.value = classes[index].name;
    noteInput.value = classes[index].description;
    UrlImgInput.value = classes[index].image;

    editId = id;
}