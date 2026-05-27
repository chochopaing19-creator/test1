let jobs = JSON.parse(localStorage.getItem("jobs"));
if (!jobs || jobs.length === 0) {
    jobs = [
        { title: "Web Developer", dept: "IT", location: "New York", salary: "80000" },
        { title: "Graphic Designer", dept: "Marketing", location: "San Francisco", salary: "70000" },
        { title: "Project Manager", dept: "Operations", location: "Los Angeles", salary: "90000" },
        { title: "HR Specialist", dept: "HR", location: "Chicago", salary: "60000" }
    ];
}
let editIndex = -1;
function displayJobs() {
    let table = document.getElementById("jobTable");
    table.innerHTML = "";
    jobs.forEach((job, index) => {
        table.innerHTML += `
        <tr>
            <td>${job.title}</td>
            <td>${job.dept}</td>
            <td>${job.location}</td>
            <td>${job.salary}</td>
            <td>
                <button class="edit"onclick="editJob(${index})">Edit</button>
                <button class="delete"onclick="deleteJob(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
    localStorage.setItem("jobs", JSON.stringify(jobs));

}
function saveJob() {
    let title = document.getElementById("title").value;
    let dept = document.getElementById("dept").value;
    let location = document.getElementById("location").value;
    let salary = document.getElementById("salary").value;
    if (!title || !dept || !location || !salary) {
        alert("Fill all fields");
        return;
    }
    let job = { title, dept, location, salary };
    if (editIndex === -1) {
        jobs.push(job);
    }
    else {
        jobs[editIndex] = job;
        editIndex = -1;
    }
    clearForm();
    displayJobs();
}
function editJob(index) {
    let job = jobs[index];
    document.getElementById("title").value = job.title;
    document.getElementById("dept").value = job.dept;
    document.getElementById("location").value = job.location;
    document.getElementById("salary").value = job.salary;
    editIndex = index;

}
function deleteJob(index) {
    let confirmDelete = confirm("Are you sure you want to delete this job?");
    if (confirmDelete) {
        jobs.splice(index, 1);
        localStorage.setItem("jobs",JSON.stringify(jobs));
        displayJobs();
    }
}
function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("location").value = "";
    document.getElementById("salary").value = "";

}
displayJobs();
