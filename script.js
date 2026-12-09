/* =========================================================
   COLLEGE TRANSPORT INFORMATION PORTAL
   script.js
   ========================================================= */


/* =========================
   1. TRANSPORT DATA
   ========================= */

const transportData = [
    {
        busNumber: "101",
        route: "Chennai – College",
        pickupPoint: "Main Bus Stop",
        timing: "8:00 AM"
    },
    {
        busNumber: "102",
        route: "Tambaram – College",
        pickupPoint: "Tambaram",
        timing: "8:15 AM"
    },
    {
        busNumber: "103",
        route: "Chrompet – College",
        pickupPoint: "Chrompet",
        timing: "8:20 AM"
    },
    {
        busNumber: "104",
        route: "Pallavaram – College",
        pickupPoint: "Pallavaram",
        timing: "8:25 AM"
    },
    {
        busNumber: "105",
        route: "Guindy – College",
        pickupPoint: "Guindy",
        timing: "8:30 AM"
    },
    {
        busNumber: "106",
        route: "Velachery – College",
        pickupPoint: "Velachery",
        timing: "8:35 AM"
    },
    {
        busNumber: "107",
        route: "Adyar – College",
        pickupPoint: "Adyar",
        timing: "8:40 AM"
    },
    {
        busNumber: "108",
        route: "Porur – College",
        pickupPoint: "Porur",
        timing: "8:45 AM"
    },
    {
        busNumber: "109",
        route: "Avadi – College",
        pickupPoint: "Avadi",
        timing: "8:50 AM"
    },
    {
        busNumber: "110",
        route: "Ambattur – College",
        pickupPoint: "Ambattur",
        timing: "8:55 AM"
    }
];


/* =========================
   2. PICKUP POINT DATA
   ========================= */




/* =========================
   3. GET HTML ELEMENTS
   ========================= */

const busList = document.getElementById("busList");
const pickupList = document.getElementById("pickupList");
const timingsTableBody = document.getElementById("timingsTableBody");
const mobileTimings = document.getElementById("mobileTimings");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const noResults = document.getElementById("noResults");

const totalBuses = document.getElementById("totalBuses");
const totalRoutes = document.getElementById("totalRoutes");
const totalPickupPoints = document.getElementById("totalPickupPoints");
const dailyTimings = document.getElementById("dailyTimings");

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");


/* =========================
   4. DISPLAY DASHBOARD DATA
   ========================= */

function updateDashboard() {

    totalBuses.textContent = transportData.length;

    // Count unique routes
    const uniqueRoutes = new Set(
        transportData.map(bus => bus.route)
    );

    totalRoutes.textContent = uniqueRoutes.size;

    // Count unique pickup points
    const uniquePickupPoints = new Set(
        transportData.map(bus => bus.pickupPoint)
    );

    totalPickupPoints.textContent = uniquePickupPoints.size;

    // Number of daily bus timings
    dailyTimings.textContent = transportData.length;
}


/* =========================
   5. DISPLAY BUS CARDS
   ========================= */

function htmlText(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
}

function displayBuses(data) {

    busList.innerHTML = "";

    if (data.length === 0) {

        noResults.classList.remove("hidden");

        return;
    }

    noResults.classList.add("hidden");


    data.forEach(bus => {

        const busCard = document.createElement("div");

        busCard.className = "bus-card";

        busCard.innerHTML = `
            <div class="bus-card-header">

                <span class="bus-number">
                    <i aria-hidden="true" class="fa-solid fa-bus"></i>
                    Bus ${htmlText(bus.busNumber)}
                </span>

                <span class="bus-status">
                    ${bus.source === "local" ? "Local route" : "Demo route"}
                </span>

            </div>


            <div class="bus-info">

                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-route"></i>

                    <div>
                        <strong>Route</strong>
                        ${htmlText(bus.route)}
                    </div>
                </div>


                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-location-dot"></i>

                    <div>
                        <strong>Pickup Point</strong>
                        ${htmlText(bus.pickupPoint)}
                    </div>
                </div>


                <div class="info-row">
                    <i aria-hidden="true" class="fa-solid fa-clock"></i>

                    <div>
                        <strong>Departure Time</strong>
                        ${htmlText(bus.timing)}
                    </div>
                </div>

            </div>


            <button
                class="view-details-btn"
                type="button">

                <i aria-hidden="true" class="fa-solid fa-circle-info"></i>
                View Details

            </button>
        `;

        busCard.querySelector(".view-details-btn").addEventListener("click", () => viewBusDetails(bus.busNumber));
        busList.appendChild(busCard);
    });
}


/* =========================
   6. VIEW BUS DETAILS
   ========================= */

function viewBusDetails(busNumber) {

    const bus = transportData.find(
        item => item.busNumber === busNumber
    );

    if (!bus) {
        return;
    }

    alert(
        `Bus Details\n\n` +
        `Bus Number: ${bus.busNumber}\n` +
        `Route: ${bus.route}\n` +
        `Pickup Point: ${bus.pickupPoint}\n` +
        `Departure Time: ${bus.timing}\n` +
        `Source: ${bus.source === "local" ? "Local route (not verified)" : "Demo route"}`
    );
}


/* =========================
   7. SEARCH FUNCTION
   ========================= */

function searchBuses() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    // If search box is empty, show all buses
    if (searchTerm === "") {

        displayBuses(transportData);

        return;
    }


    const filteredBuses = transportData.filter(bus => {

        return (
            bus.busNumber.toLowerCase().includes(searchTerm) ||
            bus.route.toLowerCase().includes(searchTerm) ||
            bus.pickupPoint.toLowerCase().includes(searchTerm) ||
            bus.timing.toLowerCase().includes(searchTerm)
        );

    });


    displayBuses(filteredBuses);
}


/* =========================
   8. CLEAR SEARCH
   ========================= */

function clearSearchInput() {

    searchInput.value = "";

    displayBuses(transportData);

    searchInput.focus();
}


/* =========================
   9. DISPLAY PICKUP POINTS
   ========================= */

function displayPickupPoints() {

    pickupList.innerHTML = "";

    [...new Set(transportData.map(bus => bus.pickupPoint))].forEach(point => {

        const card = document.createElement("div");

        card.className = "pickup-card";

        card.innerHTML = `
            <div class="pickup-icon">
                <i aria-hidden="true" class="fa-solid fa-location-dot"></i>
            </div>

            <h3>${htmlText(point)}</h3>
        `;

        pickupList.appendChild(card);
    });
}


/* =========================
   10. DISPLAY BUS TIMINGS
   ========================= */

function displayTimings(data) {

    timingsTableBody.innerHTML = "";
    mobileTimings.innerHTML = "";


    data.forEach(bus => {

        /* Desktop Table Row */

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong>Bus ${htmlText(bus.busNumber)}</strong><br>
                <small>${bus.source === "local" ? "Local" : "Demo"}</small>
            </td>

            <td>${htmlText(bus.route)}</td>

            <td>${htmlText(bus.pickupPoint)}</td>

            <td>
                <strong>${htmlText(bus.timing)}</strong>
            </td>
        `;

        timingsTableBody.appendChild(row);


        /* Mobile Timing Card */

        const card = document.createElement("div");

        card.className = "timing-card";

        card.innerHTML = `
            <div class="timing-card-header">

                <strong>
                    <i aria-hidden="true" class="fa-solid fa-bus"></i>
                    Bus ${htmlText(bus.busNumber)} · ${bus.source === "local" ? "Local" : "Demo"}
                </strong>

                <span class="timing-badge">
                    ${htmlText(bus.timing)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-route"></i>

                <span>
                    ${htmlText(bus.route)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-location-dot"></i>

                <span>
                    ${htmlText(bus.pickupPoint)}
                </span>

            </div>


            <div class="timing-detail">

                <i aria-hidden="true" class="fa-solid fa-clock"></i>

                <span>
                    Morning: ${htmlText(bus.timing)}
                </span>

            </div>
        `;

        mobileTimings.appendChild(card);
    });
}


/* =========================
   11. MOBILE NAVIGATION
   ========================= */

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }
});


/* =========================
   12. CLOSE MOBILE MENU
      AFTER CLICKING A LINK
   ========================= */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   13. SEARCH EVENT
   ========================= */

searchInput.addEventListener("input", () => {

    searchBuses();

});


/* =========================
   14. CLEAR SEARCH EVENT
   ========================= */

clearSearch.addEventListener("click", () => {

    clearSearchInput();

});


/* =========================
   15. INITIALIZE WEBSITE
   ========================= */

function initializePortal() {

    // Dashboard statistics
    updateDashboard();

    // Display all buses
    displayBuses(transportData);

    // Display pickup points
    displayPickupPoints();

    // Display timings
    displayTimings(transportData);

}


/* =========================
   16. START APPLICATION
   ========================= */

document.addEventListener("DOMContentLoaded", () => {

    initializePortal();

});


/* =========================================================
   END OF SCRIPT.JS
   ========================================================= */