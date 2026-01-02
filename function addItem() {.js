function addItem() {
    let item = document.getElementById("item").value;
    let place = document.getElementById("place").value;

    if (item === "" || place === "") {
        alert("Please enter all details");
        return;
    }

    let list = document.getElementById("list");
    let li = document.createElement("li");
    li.textContent = item + " - Lost at " + place;
    list.appendChild(li);

    document.getElementById("item").value = "";
    document.getElementById("place").value = "";
}
