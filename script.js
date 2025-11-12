const input_name = document.getElementById('input_name')
const input_surname = document.getElementById('input_surname')
const input_patronymic = document.getElementById('input_patronymic')
const input_Bdate = document.getElementById('input_Bdate')
const input_entrance = document.getElementById('input_entrance')
const input_faculty = document.getElementById('input_faculty')
const create_btn = document.getElementById('create_btn')
const tableBody = document.getElementById('tableBody')
const sortName = document.getElementById('sortName')
const sortFaculty = document.getElementById('sortFaculty')
const sortEntrance = document.getElementById('sortEntrance')
const sortBdate = document.getElementById('sortBdate')
const searchStudentName = document.getElementById('searchStudentName')

let studentArr = []

let currentSortField = null;

function validation() {
    const requiredFields = [
        input_name.value,
        input_surname.value,
        input_Bdate.value,
        input_entrance.value,
        input_faculty.value,
    ]

    if (requiredFields.some(el => el.trim() === '')) {
        alert('Все обязательные поля должны быть заполнены')
        return false
    }

    const birthDate = new Date(input_Bdate.value)
    const currentDate = new Date()
    const minDate = new Date('1900-01-01')

    if (birthDate >= currentDate || birthDate <= minDate) {
        alert('Некорректная дата рождения')
        return false
    }

    const inputDate = new Date(input_entrance.value)
    const minStartDate = new Date('2000-09-01')
    const maxStartDate = new Date()

    if (inputDate < minStartDate || inputDate > maxStartDate) {
        alert('Некорректная дата начала обучения')
        return false;

    }

    return true
}

function clearForm() {
    input_name.value = ''
    input_surname.value = ''
    input_patronymic.value = ''
    input_Bdate.value = ''
    input_entrance.value = ''
    input_faculty.value = ''
}

create_btn.addEventListener('click', (e) => {
    e.preventDefault()

    if (validation()) {
        const student = {
            name: input_name.value.trim(),
            surname: input_surname.value.trim(),
            patronymic: input_patronymic.value.trim(),
            birthDate: input_Bdate.value,
            entrance: input_entrance.value,
            faculty: input_faculty.value.trim()
        }
        studentArr.push(student)
        console.log('Студент добавлен')
        console.log(studentArr)

        renderStudents(studentArr)
        clearForm()
    }
})

function renderStudents(mas) {
    tableBody.innerHTML = ''

    mas.forEach(student => {
        const bDay = new Date(student.birthDate)
        const today = new Date()
        let age = today.getFullYear() - bDay.getFullYear()
        const monthDiff = today.getMonth() - bDay.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < bDay.getDate())) {
            age--;
        }

        const formattedDate = `${String(bDay.getDate()).padStart(2, '0')}.${String(bDay.getMonth() + 1).padStart(2, '0')}.${bDay.getFullYear()}`;

        const entranceYear = parseInt(student.entrance)
        const graduationYear = entranceYear + 4
        const currentYear = today.getFullYear()
        const currentMonth = today.getMonth()

        let studentStatus
        if (currentYear > graduationYear || (currentYear === graduationYear && currentMonth >= 8)) {
            studentStatus = 'закончил'
        } else {
            const course = Math.min(currentYear - entranceYear, 4)
            studentStatus = `${course} курс`
        }

        const fio = `${student.surname} ${student.name} ${student.patronymic || ''}`.trim();

        const row = document.createElement('tr')
        row.innerHTML = `
            <td>${fio}</td>
            <td>${student.faculty}</td>
            <td>${formattedDate} (${age} лет)</td>
            <td>${entranceYear}-${graduationYear} (${studentStatus})</td>
        `

        tableBody.appendChild(row)
    })
}

// document.addEventListener('DOMContentLoaded', function() {
//     renderStudents()
// })

function sortStudentName() {
    if (currentSortField === 'name') {
        studentArr.reverse()
        renderStudents(studentArr)
        return
    }
    currentSortField = 'name';

    studentArr.sort((a, b) => `${a.surname} ${a.name} ${a.patronymic}`.localeCompare(`${b.surname} ${b.name} ${b.patronymic}`))
    renderStudents(studentArr)
}

function sortStudentFaculty() {
    if (currentSortField === 'faculty') {
        studentArr.reverse()
        renderStudents(studentArr)
        return
    }
    currentSortField = 'faculty'

    studentArr.sort((a, b) => a.faculty.localeCompare(b.faculty))
    renderStudents(studentArr)
}

// function sortStudentBdate(){
//     if(currentSortField === 'Bday'){
//         studentArr.reverse()
//         renderStudents()
//         return
//     }
//     currentSortField === 'Bday'

//     studentArr.sort(())
// }

sortName.addEventListener('click', sortStudentName)
sortFaculty.addEventListener('click', sortStudentFaculty)



function searchStudents() {
    const searchTerm = searchStudentName.value.trim().toLowerCase()
    
    if (searchTerm === '') {
        renderStudents(studentArr)
        return
    }
    
    const filteredStudents = studentArr.filter(student => {
        const fullName = `${student.surname} ${student.name} ${student.patronymic}`.toLowerCase().trim()
        return fullName.includes(searchTerm)
    })
    
    renderStudents(filteredStudents)
}

searchStudentName.addEventListener('input', searchStudents)