const  openbtn = document.getElementById("openbtn")
const  closebtn = document.getElementById("closebtn")
const  sidebar = document.getElementById("sidebar")
function toggleSidebar() {
    sidebar.classList.toggle("-translate-x-full");
}
openbtn.addEventListener("click", toggleSidebar);
closebtn.addEventListener("click", toggleSidebar);


