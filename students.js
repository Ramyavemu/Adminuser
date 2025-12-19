


// async function getdata() {
//     try {
//         const res = await fetch("http://localhost:3002/data");
//         if (!res.ok) throw new Error("Fetch failed");
//         const data = await res.json();
//         showData(data);
//     } catch (err) {
//         console.error(err);
//     }
// }

// function showData(data) {
//     const container = document.getElementById("container");
//     container.innerHTML = "";

//     data.forEach(obj => {
//         const card = document.createElement("div");
//         card.className = "glass-card";

//         card.innerHTML = `
//             <div class="image-wrapper">
//                 <img src="${obj.image}" alt="${obj.name}">
//             </div>
//             <p class="card-id">ID : ${obj.id}</p>
//             <p class="card-name">${obj.name}</p>
//         `;

//         container.appendChild(card);
//     });
// }

// document.addEventListener("DOMContentLoaded", getdata);
async function getData() {
    try {
        const res = await fetch("http://localhost:3000/data");
        if (!res.ok) throw new Error("Fetch failed");
        const data = await res.json();
        showData(data);
    } catch (err) {
        console.error(err);
        document.getElementById("container").innerHTML =
            "<p style='color:red;'>Failed to load student data.</p>";
    }
}

function showData(data) {
    const container = document.getElementById("container");
    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.innerHTML = "<p>No student data available.</p>";
        return;
    }

    data.forEach(student => {
        const card = document.createElement("div");
        card.className = "glass-card";

        card.innerHTML = `
            <div class="image-wrapper">
                <img src="${student.image}" alt="${student.name}">
            </div>
            <p class="card-id">ID : ${student.id}</p>
            <p class="card-name">${student.name}</p>
        `;

        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", getData);
