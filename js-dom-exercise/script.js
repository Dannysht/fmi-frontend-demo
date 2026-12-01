const TOTAL_SPACES = 12;

const parkingSpaces = [
    { id: 1, registration: '' },
    { id: 2, registration: 'CB 1234 AB' },
    { id: 3, registration: '' },
    { id: 4, registration: '' },
    { id: 5, registration: 'CA 5678 BT' },
    { id: 6, registration: '' },
    { id: 7, registration: '' },
    { id: 8, registration: '' },
    { id: 9, registration: 'CB 9012 KK' },
    { id: 10, registration: '' },
    { id: 11, registration: '' },
    { id: 12, registration: '' },
];


let selectedSpace = null;
const parkingLot = document.getElementById("parking-lot");

function generateParkingSpaces() {
    parkingSpaces.forEach((space, index) => {
        const button = document.createElement("button");
        const spaceNumber = document.createElement("span");
        const spaceStatus = document.createElement("span");
        button.classList.add("parking-space");
        button.setAttribute("data-id", index + 1);
        spaceNumber.className = "space-number";
        // Alternatively
        // spaceNumber.textContent = "P" + space.id;
        spaceNumber.textContent = `P${space.id}`;
        if (!space.registration) {
            button.classList.add("available");
            spaceStatus.className = "space-status";
            spaceStatus.textContent = "Available";
        } else {
            button.classList.add("occupied");
            spaceStatus.className = "registration-number";
            spaceStatus.textContent = space.registration;
        }
        button.append(spaceNumber, spaceStatus);
        parkingLot.appendChild(button);
    })
}

function selectSpace(id) {
    // TODO
}

function parkVehicle() {
    // TODO
}

function releaseSpace() {
    // TODO
}

function updateStatistics() {
    // TODO
}

generateParkingSpaces();