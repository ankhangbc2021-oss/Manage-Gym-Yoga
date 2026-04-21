let schedule = JSON.parse(localStorage.getItem("schedule"));
const currUser = JSON.parse(localStorage.getItem("currUser"));
const users = JSON.parse(localStorage.getItem("users"));
let stats = JSON.parse(localStorage.getItem("stats")) || [];
const classes = JSON.parse(localStorage.getItem("classes"));

if (!(currUser) || currUser.role !== "admin"){
    location.href = "../auth/login.html";
}
const btnLogout = document.getElementById('btn-logout');
const pageHome = document.getElementById('page-home');
const adminTable = document.getElementById('admin-schedule-body')

const spanGym = document.getElementById('Gym');
const spanYoga = document.getElementById('Yoga');
const spanZumba = document.getElementById('Zumba');

const modal = document.getElementById('booking-modal');
const closeBtn = document.getElementById('close-booking');
const bookingForm =  document.getElementById('booking-form');
const menuToggleBtn = document.getElementById('btn-menu-toggle');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const pageServices = document.getElementById('page-services');

const filterClass = document.getElementById('filter-class');
const filterEmail = document.getElementById('filter-email');
const filterDate = document.getElementById('filter-date');

const adminOption = document.getElementById('adminOption');
const filterOption = document.getElementById('filterOption');

if(!schedule || schedule.length === 0) {
    schedule = [];

    let newSchedule = {
        classId: 1,
        createAt: new Date(),
        date: "2026-04-09",
        id: Date.now(),
        status: "cancel",
        time: "07:00 - 09:00",
        updatedAt: new Date(),
        usersId: 1
    }
    schedule.push(newSchedule);
    localStorage.setItem('schedule',JSON.stringify(schedule));

    schedule = JSON.parse(localStorage.getItem('schedule'));
}

let editId;

if (currUser){
    btnLogout.textContent = "";
    btnLogout.textContent = "Đăng xuất";
}else{
    btnLogout.textContent = "";
    btnLogout.textContent = "Đăng nhập";
}

const localStorageStats = () => {
    let countGym = 0 ;
    let countYoga = 0 ;
    let countZumba = 0 ;
    let totalBooking = 0;
    let totalPending = 0;
    let totalApproved = 0;
    let totalCancel = 0;

    schedule.forEach((s) => {
        (s.classId === 1) ? countGym++:
        (s.classId === 2) ? countYoga++:
        (s.classId === 3) ? countZumba++: countZumba;

        totalBooking++;

        (s.status === "pending")? totalPending++:
        (s.status === "approved")? totalApproved++:
        totalCancel++;
    })
    
    let stat = {
        totalBookings: totalBooking,
        pendingBookings: totalPending,
        approvedBookings: totalApproved,
        cancelledBookings: totalCancel,
        classCounts: {
            gym: countGym,
            yoga: countYoga,
            zumba: countZumba,
        }
    }
    
    stats = [stat];
    localStorage.setItem("stats", JSON.stringify(stats));
}
localStorageStats();

[spanGym,spanYoga,spanZumba].forEach((span) => span.innerHTML = "")
if(spanGym.textContent.trim() === "") {

    spanGym.textContent = stats[0].classCounts.gym;
    spanYoga.textContent = stats[0].classCounts.yoga;
    spanZumba.textContent = stats[0].classCounts.zumba;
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

pageServices.addEventListener('click', (e) => {
    e.preventDefault();
    location.href = "../../pages/admin/services.html"
})

const deleteBooking = (id) => {
    let confirmDelete = confirm("Bạn có muốn xóa lịch tập này không?");
    
    if(!confirmDelete){
        return;
    };
    
    schedule = schedule.filter(p => p.id !== id);

    localStorage.setItem("schedule", JSON.stringify(schedule));
    renderTableAdmin(schedule);
    location.reload();
    alert("Đã xóa thành công");
}

const editBooking = (id) => {
    const classId = document.getElementById('ClassName');
    const dateBooking = document.getElementById('date-booking');
    const timeBooking = document.getElementById('time-booking');

    let index = schedule.findIndex(p => p.id === id);

    if(index === -1) return;

    modal.style.display = "flex";

    classId.value = schedule[index].classId;
    dateBooking.value = schedule[index].date;
    timeBooking.value = schedule[index].time;

    editId = id;
}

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

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const classInput = document.getElementById('ClassName');
    const dateBookingInput = document.getElementById('date-booking');
    const timeBookingInput = document.getElementById('time-booking');

    const classId = document.getElementById('ClassName').value.trim();
    const dateBooking = document.getElementById('date-booking').value.trim();
    const timeBooking = document.getElementById('time-booking').value.trim();

    let isClassValid = textError(classInput, "Bạn chưa chọn lớp học");
    let isDateValid = textError(dateBookingInput, "Bạn chưa chọn ngày tập");
    let isTimeValid = textError(timeBookingInput, "Bạn chưa chọn khung giờ");

    const today = new Date().toISOString().split("T")[0];
    if(dateBooking < today) {
        dateBookingInput.style.border = "1px solid red"
        dateBookingInput.nextElementSibling.textContent = "Không được chọn ngày đã qua";
        return;
    }

    if (!isClassValid || !isDateValid || !isTimeValid) return;


    let checkDate = schedule.find(p =>
        p.id !== Number(editId) &&
        p.usersId === currUser.id &&
        p.date === dateBooking &&
        p.time === timeBooking &&
        p.classId === Number(classId)
    );

    if(checkDate) {
        alert ("Lịch này đã có rồi!");
        return;
    }

    let index = schedule.findIndex(p => p.id === Number(editId));

    if(index === -1) {
        alert("Không tìm thấy để sửa!");
        return;
    }

    schedule[index].classId = Number(classId);
    schedule[index].date = dateBooking;
    schedule[index].time = timeBooking;
    schedule[index].updatedAt = new Date();

    localStorage.setItem('schedule', JSON.stringify(schedule));

    renderTableAdmin(schedule);
    bookingForm.reset();
    modal.style.display = "none";
    location.reload();
})

const filterData = () => {
    const classValue = filterClass.value;
    const emailValue = filterEmail.value.toLowerCase().trim();
    const dateValue =  filterDate.value;

    const result = schedule.filter((item) => {
        const user = users.find((u) => u.id === item.usersId);

        const matchClass = !classValue || item.classId === Number(classValue);
        const matchEmail = !emailValue || (user && user.email.toLowerCase().includes(emailValue));
        const matchDate = !dateValue || item.date === dateValue;
        
        return matchClass && matchEmail && matchDate;
    });
    
    renderTableAdmin(result);
}

const renderOption = (option) => {
    option.innerHTML = "";

    let listOption = classes.map((c) => {
        return `
        <option value="${c.id}">${c.name}</option>`
    }).join("");

    option.innerHTML = listOption;
    
};
renderOption(adminOption);
renderOption(filterOption);

const renderTableAdmin = (list) => {
    adminTable.innerHTML = "";

    let filtered = list.sort((a, b) => {
        let Ida = a.classId;
        let Idb = b.classId;

        let ClassNameA = classes.find((c) => 
            c.id === Ida
        );
        let ClassNameB = classes.find((c) => 
            c.id === Idb
        );

        let nameA = ClassNameA? ClassNameA.name : "Lớp học đã bị xóa" ;
        let nameB = ClassNameB? ClassNameB.name : "Lớp học đã bị xóa" ;

        return nameA.localeCompare(nameB);
    });
    let newRow = filtered.map(p => {

        let saveClassId = p.classId;
        let valueClassName = classes.find((c) => 
            c.id === saveClassId
        );

        let className = valueClassName? valueClassName.name : "Lớp học đã bị xóa" ;

        let saveId = p.usersId;

        let user = users.find(p => p.id === saveId);

        return `
            <tr>
                <td>${className}</td>
                <td>${p.date}</td>
                <td>${p.time}</td>
                <td>${user.fullname}</td>
                <td>${user.email}</td>
                <td>
                    <button class="btn-edit" onclick="editBooking(${p.id})">Sửa</button>
                    <button class="btn-delete" onclick="deleteBooking(${p.id})">Xóa</button>
                </td>
            </tr>`;
    }).join("");
    
    adminTable.innerHTML = newRow;
}

if (!schedule || schedule.length === 0) {
    adminTable.innerHTML = "";
    adminTable.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center; padding: 20px;">
                Không có dữ liệu
            </td>
        </tr>
    `;
}else {
    renderTableAdmin(schedule);
}

filterClass.addEventListener('change', filterData);
filterEmail.addEventListener('input', filterData);
filterDate.addEventListener('change', filterData);


closeBtn.addEventListener("click", () => {
    const classInput = document.getElementById('ClassName');
    const dateBookingInput = document.getElementById('date-booking');
    const timeBookingInput = document.getElementById('time-booking');

    [classInput, dateBookingInput, timeBookingInput].forEach(p => {
        p.style.border = "1px solid #D1D5DB";
        p.nextElementSibling.textContent = "";

    });

    modal.style.display = "none";
    bookingForm.reset();
})

menuToggleBtn.onclick = () => {
    document.body.classList.toggle('nav-open');
};

sidebarBackdrop.onclick = () => {
    document.body.classList.remove('nav-open');
};


