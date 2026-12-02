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
const reserveSpaceButton = document.getElementById("park-btn");
const vehicleRegistrationInput = document.getElementById("registration");
reserveSpaceButton.addEventListener('click', parkVehicle);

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
        button.addEventListener('click', selectSpace);
    })
}

function selectSpace() {
    document.querySelectorAll(".parking-space")
        .forEach((space) => space.classList.remove('selected'));
    this.classList.add("selected");
    selectedSpace = this.querySelector(".space-number").textContent;
    document.getElementById("selected-space").textContent = selectedSpace;
}

function parkVehicle() {
    const selectedSpace = document.querySelector(".selected");
    const status = selectedSpace.querySelector(".registration-number") ?? false;
    const currentVehicle = vehicleRegistrationInput.value.toUpperCase().trim();
    const regex = /[A-Z]{1,2}\s?[0-9]{4}\s?[A-Z]{2}/

    // if (!selectedSpace) {
    //     alert("Няма избрано паркомясто!");
    //     return;
    // }
    if (status) {
        alert("Мястото е заето!");
        return;
    }
    if (!regex.test(currentVehicle)) {
        alert("Невалиден номер");
        return;
    }
    if (parkingSpaces.find((el) => el.registration === currentVehicle)) {
        alert("МПС-то вече е паркирано!");
        return;
    }
    selectedSpace.classList.remove('available');
    selectedSpace.classList.add('occupied');
    selectedSpace.children[1].className = "registration-number";
    selectedSpace.children[1].textContent = currentVehicle;
}

function releaseSpace() {
    // TODO
}

function updateStatistics() {
    // TODO
}

generateParkingSpaces();