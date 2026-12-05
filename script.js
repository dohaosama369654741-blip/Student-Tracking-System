class Student {
    constructor(name, attendance, g1, g2, g3) {
        this.name = name;
        this.attendance = attendance;
        this.g1 = g1;
        this.g2 = g2;
        this.g3 = g3;
    }

    getTotal() {
        return this.g1 + this.g2 + this.g3;
    }

    getResult() {
        if (this.attendance >= 75 &&
            this.g1 >= 50 &&
            this.g2 >= 50 &&
            this.g3 >= 50) {
            return "ناجح";
        } else {
            return "راسب";
        }
    }
}

let students = [
    new Student("أحمد", 90, 80, 75, 85),
    new Student("مريم", 85, 70, 60, 80),
    new Student("سارة", 95, 90, 85, 95),
    new Student("محمد", 60, 45, 50, 55),
    new Student("نور", 80, 48, 60, 70),
    new Student("عمر", 90, 65, 70, 75),
    new Student("ملك", 70, 40, 45, 50),
    new Student("يوسف", 88, 55, 60, 65),
    new Student("ليلى", 92, 85, 90, 80),
    new Student("آدم", 78, 50, 55, 60)
];

function showStudents() {
    let table = document.getElementById("students");
    table.innerHTML = "";

    let success = 0;
    let failure = 0;

    students.forEach(function(student) {
        let row = table.insertRow();

        row.insertCell(0).textContent = student.name;
        row.insertCell(1).textContent = student.getTotal();
        row.insertCell(2).textContent = student.getResult();

        if (student.getResult() == "ناجح") {
            success++;
        } else {
            failure++;
        }
    });

    document.getElementById("report").textContent =
        "عدد الطلاب: " + students.length +
        " | الناجحون: " + success +
        " | الراسبون: " + failure;
}

function addStudent() {
    let name = document.getElementById("name").value;
    let attendance = Number(document.getElementById("attendance").value);
    let g1 = Number(document.getElementById("grade1").value);
    let g2 = Number(document.getElementById("grade2").value);
    let g3 = Number(document.getElementById("grade3").value);

    if (name == "" || attendance < 0 || attendance > 100 ||
        g1 < 0 || g1 > 100 || g2 < 0 || g2 > 100 ||
        g3 < 0 || g3 > 100) {
        alert("من فضلك أدخلي البيانات بشكل صحيح");
        return;
    }

    students.push(new Student(name, attendance, g1, g2, g3));

    showStudents();
}

function mercy() {
    students.forEach(function(student) {
        if (student.attendance >= 75) {
            if (student.g1 >= 45 && student.g1 < 50) student.g1 = 50;
            if (student.g2 >= 45 && student.g2 < 50) student.g2 = 50;
            if (student.g3 >= 45 && student.g3 < 50) student.g3 = 50;
        }
    });

    showStudents();
    alert("تم تطبيق لجنة الرأفة");
}

showStudents();