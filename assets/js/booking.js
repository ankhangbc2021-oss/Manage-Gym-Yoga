let  schedule = JSON.parse(localStorage.getItem("schedule"));
const currUser = JSON.parse(localStorage.getItem('currUser'));
const users = JSON.parse(localStorage.getItem('users'));

const openBtn = document.getElementById("open-booking");
const closeBtn = document.getElementById("close-booking");
const modal = document.getElementById("booking-modal");
const btnSave = document.getElementById('btn-save');
const textModal = document.getElementById('text-modal');
let editId = null;

const bookingForm = document.getElementById('booking-form');
let bookingTableBody = document.getElementById('bookingTableBody');

if (!currUser) {
    location.href = "../auth/login.html";
}

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    textModal.textContent = "Tạo lịch tập";
    btnSave.textContent = "Tạo";
});

if(!schedule || schedule.length === 0) {
    schedule = [];

    let newSchedule = {
        classId: 1,
        createAt: new Date(),
        date: "2026-04-09",
        id: Date.now(),
        status: "pending",
        time: "07:00 - 09:00",
        updatedAt: new Date(),
        usersId: 1
    }
    schedule.push(newSchedule);
    localStorage.setItem('schedule',JSON.stringify(schedule));

    schedule = JSON.parse(localStorage.getItem('schedule'));
}

closeBtn.addEventListener("click", () => {
    const classInput = document.getElementById('ClassName');
    const dateBookingInput = document.getElementById('date-booking');
    const timeBookingInput = document.getElementById('time-booking');

    modal.style.display = "none";
    [classInput, dateBookingInput, timeBookingInput].forEach(input => {
        input.style.border = "1px solid #D1D5DB";
        input.nextElementSibling.textContent = "";
    });

    bookingForm.reset();
});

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

    if (editId) {
        
        let isClassValid = textError(classInput, "Bạn chưa chọn lớp học");
        let isDateValid = textError(dateBookingInput, "Bạn chưa chọn ngày tập");
        let isTimeValid = textError(timeBookingInput, "Bạn chưa chọn khung giờ");

        if (!isClassValid || !isDateValid || !isTimeValid) return;

        let index = schedule.findIndex(p => p.id === editId);

        schedule[index].classId = Number(classId);
        schedule[index].date = dateBooking;
        schedule[index].time = timeBooking;
        schedule[index].updatedAt = new Date();

        let checkDate = schedule.find(p => 
            p.id !== Number(editId) &&
            p.usersId === currUser.id && 
            p.date === dateBooking && 
            p.time === timeBooking && 
            p.classId === Number(classId)
        );

        if (checkDate){
            alert("Bạn đã đặt lịch này rồi!");
            return;
        };

        editId = null;
        textModal.textContent = "Tạo lịch tập";
        btnSave.textContent = "Tạo";
    }else{

        let isClassValid = textError(classInput, "Bạn chưa chọn lớp học");
        let isDateValid = textError(dateBookingInput, "Bạn chưa chọn ngày tập");
        let isTimeValid = textError(timeBookingInput, "Bạn chưa chọn khung giờ");

        if (!isClassValid || !isDateValid || !isTimeValid) return;
        
        let checkDate = schedule.find(p => 
            p.usersId === currUser.id && 
            p.date === dateBooking && 
            p.time === timeBooking && 
            p.classId === Number(classId)
        );

        if (checkDate){
            alert("Bạn đã đặt lịch này rồi!");
            bookingForm.reset();
            return;
        };

        let newSchedule = {
            id: Date.now(),
            usersId: currUser.id,
            classId: Number(classId),
            date: dateBooking,
            time: timeBooking, 
            status: "pending",
            createAt: new Date(),
            updatedAt: new Date()
        };
        schedule.push(newSchedule);
    }

    localStorage.setItem('schedule', JSON.stringify(schedule));

    renderTable();
    modal.style.display = "none";
    bookingForm.reset();
})

const renderTable = () => {
    bookingTableBody.innerHTML = "";

    let filtered = schedule.filter((s) => s.usersId === currUser.id)
    .sort((a, b) => {
        const nameA = (a.classId === 1)? "Gym": (a.classId === 2)? "Yoga": "Zumba";
        const nameB = (b.classId === 1)? "Gym": (b.classId === 2)? "Yoga": "Zumba";

        return nameA.localeCompare(nameB);
    });

    let newRow = filtered.map(p => {

        if (p.usersId !== currUser.id){
            return;
        }

        let className = 
            (p.classId === 1)? "Gym":
            (p.classId === 2)? "Yoga":
            "Zumbia";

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
        </tr>`

    }).join("");
    bookingTableBody.innerHTML = newRow;
};
renderTable();

const deleteBooking = (id) => {
    let confirmDelete = confirm("Bạn có muốn xóa lịch tập này không?");
    
    if(!confirmDelete){
        return;
    };
    
    schedule = schedule.filter(p => p.id !== id);
    
    localStorage.setItem('schedule', JSON.stringify(schedule));

    renderTable();
    alert("Đã xóa thành công");
};

const editBooking = (id) => {
    btnSave.textContent = "Lưu";
    textModal.textContent = "Sửa lịch tập";

    const classId = document.getElementById('ClassName');
    const dateBooking = document.getElementById('date-booking');
    const timeBooking = document.getElementById('time-booking');

    let index = schedule.findIndex(p => p.id === id);

    if (index === -1) return;

    modal.style.display = "flex";

    classId.value = schedule[index].classId;
    dateBooking.value = schedule[index].date;
    timeBooking.value = schedule[index].time;
    
    editId = id;
};



