function startgame() {

    alert("Le jeu commance !");
    console.log("Le bouton Start a été cliqué.")

    
    const container = document.querySelector("playcontainer");
    container.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        let btn = document.createElement("button");
        btn.innerText = "Bouton " + i;
    }
}

document.getElementById("buttonStart").addEventListener("click", startgame)