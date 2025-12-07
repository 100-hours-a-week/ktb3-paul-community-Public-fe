/* =====================
    로그인 요청
===================== */
loginBtn?.addEventListener("click", () => {
    const email = document.getElementById("emailInput").value;
    const password = document.getElementById("passwordInput").value;

    const reqData = {
        email: email,
        password: password,
    };

    console.log(email);
    console.log(password);


    fetch("http://localhost:8080/auth", {
        method: "POST",
        credentials:"include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqData)
    })
        .then(res => res.json())
        .then(data => {
            console.log("응답:", data);

            if (data.message === "success") {
                window.location.href = "../html/postList.html";
            }
        })
        .catch(err => console.error("요청 오류:", err));
});
