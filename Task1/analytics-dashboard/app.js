document.addEventListener("DOMContentLoaded", () => {
  Chart.defaults.font.family = "'Inter',sans-serif";
  Chart.defaults.color = "#6b7280";

  const revenueCtx = document.getElementById("revenueChart");
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Revenue ($)",
            data: [12000, 19000, 15000, 22000, 18000, 25000],
            backgroundColor: "#2563eb", // Matches --primary-accent
            borderRadius: 4,
          },
        ],
      },
      options: {r
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true, grid: { color: "#e5e7eb" } },
          x: {
            grid: { display: false },
          },
        },
      },
    });
  }

  const userCtx = document.getElementById("userChart");
  if (userCtx) {
    new Chart(userCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Active Users",
            data: [500, 800, 750, 1100, 1000, 1500],
            borderColor: "#10b981", // Emerald green
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            borderWidth: 2,
            fill: true,
            tension: 0.4, // Creates a smooth, curved line
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb" },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    });
  }
});
