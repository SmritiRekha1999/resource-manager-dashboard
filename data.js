document.addEventListener("DOMContentLoaded", function(){
    console.log("DOM loaded");

/* line chart - utilization */
const utilChartEl =document.getElementById("utilChart");

new Chart(utilChartEl, {
    type: "line",
    data: {
        labels: ["May", "June", "July", "Aug", "Sept", "Oct"],
        datasets: [
            {
                label: "Overall Utilization",
                data: [62, 68, 78, 95, 48, 84],
                tension: 0.4,
                fill: true,
                backgroundColor: "rgba(13, 110, 253, 0.1)",
                borderColor: "rgba(13, 110, 253, 1)",
                pointRadius: 4,
            },
        ],
    },
    options: {
        responsive: true,
        scales: {
            y:{
                min: 40,
                max: 100,
            },
        },
    },
});


/* bar chart */
const barCtx = document.getElementById("reportBar");
new Chart(barCtx, {
  type: "bar",
  data: {
    labels: ["Payments", "Analytics", "Infra", "AI", "CRM"],
    datasets: [
      {
        label: "Project Efficiency (%)",
        data: [60, 89, 88, 87, 76],
        backgroundColor: "rgba(13,110,253,0.6)",
        borderRadius: 6,
      },
    ],
  },
  options: {
    responsiveness: true,
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  },
});

/* pie chart */
const pieCtx = document.getElementById("reportPie");
new Chart(pieCtx, {
  type: "doughnut",
  data: {
    labels: ["Front-end", "Backend", "Data science", "QA", "Devops"],
    datasets: [
      {
        data: [20, 30, 40, 24, 10],
        backgroundColor: [
          "rgba(13,110,253,0.8)",
          "rgba(25,135,84,0.8)",
          "rgba(255,193,7,0.8)",
          "rgba(220,53,69,0.8)",
          "rgba(102,16,242,0.8)",
        ],
      },
    ],
  },
  options: {
    plugins: { legend: { position: "bottom" } },
  },
});




/* modals */

document.getElementById("saveProjectBtn").addEventListener("click", function(){

    const name = document.getElementById("projectName").value;
    const team = document.getElementById("projectTeam").value;
    const progress = document.getElementById("projectProgress").value;
    const due = document.getElementById("projectDue").value;

    if(!name || !team || !progress || !due){
        alert("Please fill all fields!");
        return;
    }

    const projectCard = `
    <div class= "col-md-6 col-lg-4">
        <div class= "card border-0 shadow-sm h-100">
            <div class = "card-body">
                <h6 class = "fw-bold">${name}</h6>
                <p class = "text-muted mb-2">
                    Team: <strong>${team}</strong>
                </p>
                <div class="progress mb-2" style="height: 10px">
            <div class="progress-bar" style="width: ${progress}%"></div>
            </div>
            <small class="text-muted">${progress}% complete</small>
            </div>
            <div class="card-footer bg-white border-0 d-flex justify-content-between">
          <span>
            <i class="fa-regular fa-calendar"></i> Due: ${due}
          </span>
          <a href="#" class="btn btn-sm btn-outline-primary">View</a>
        </div>
        </div>
    </div>
 `;

 document.getElementById("projectsContainer")
    .insertAdjacentHTML("beforeend", projectCard);

  // reset form
  document.getElementById("addProjectForm").reset();

  // close modal
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("addProjectModal")
  );
  modal.hide();
});
});