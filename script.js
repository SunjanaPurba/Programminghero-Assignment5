let heartCount = 0;
let coinCount = 100;
let copyCount = 0;
let callHistory = [];

const heartCounter = document.getElementById("heartCount");
const coinCounter = document.getElementById("coinCount");
const copyCounter = document.getElementById("copyCount");
const callHistoryList = document.getElementById("callHistory");

//----------------------------- heartCount -----------------------------------------------
function addHeart() {
    heartCount++;
    heartCounter.textContent = heartCount;
}

// -------------------copyNumber-------------------------------------------------------
function copyNumber(number) {
    navigator.clipboard.writeText(number).then(() => {
        copyCount++;
        copyCounter.textContent = `${copyCount} Copy`;
        alert(`📋Number ${number} copied to clipboard!`);
    });
}

// -------------------makeCall-------------------------------------------------------
function makeCall(serviceName, serviceNumber) {
    if (coinCount < 20) {
        alert("🪙Not enough coins to make a call!");
        return;
    }

    coinCount -= 20;
    coinCounter.textContent = coinCount;

    alert(`📞 Calling ${serviceName} (${serviceNumber})...`);

    callHistory.push({
        service: serviceName,
        number: serviceNumber,
        time: new Date().toLocaleTimeString()
    });

    updateHistory();
}

// -------------------callHistory-------------------------------------------------------
function updateHistory() {
    callHistoryList.innerHTML = "";

    callHistory.forEach(item => {
        const li = document.createElement("li");
        li.className = "bg-white p-4 mt-4 rounded-lg shadow-md border border-gray-200";
        li.innerHTML = `
            <div class="flex justify-between">
                <div class="font-medium">${item.service}</div>
                <div class="text-gray-900 text-sm mt-2">${item.time}</div>
            </div>
            <div class="text-gray-500 text-sm">${item.number}</div>
        `;
        callHistoryList.appendChild(li);
    });
}

// -------------------clearHistory-------------------------------------------------------
function clearHistory() {
    callHistory = [];
    callHistoryList.innerHTML = "";
}
