document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // باش ما يعملش reload للصفحة

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

  
    if (username === "asim" && password === "1234") {
        window.location.assign("home.html");
    } else {
        alert("❌ Wrong name or password!");
    }
});
