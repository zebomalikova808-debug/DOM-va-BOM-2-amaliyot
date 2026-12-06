let dark = document.getElementById("dark");

dark.onclick = () => {
    document.body.classList.toggle("bg-black");
    dark.classList.toggle("bg-white");
    if(dark.textContent === "dark") {
        dark.textContent = "light" ;
    } else {
        dark.textContent = "dark";
    }
}