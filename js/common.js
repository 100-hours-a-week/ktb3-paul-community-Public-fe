/********************************************
 * 드롭다운 공통 처리 (common.js)
 ********************************************/

const headerProfileBtn = document.getElementById("headerProfileBtn");
const profileDropdown = document.getElementById("profileDropdown");

const editInfoBtn = document.getElementById("editInfoBtn");
const editPwBtn = document.getElementById("editPwBtn");
const logoutBtn = document.getElementById("logoutBtn");



/* =====================
    드롭다운 토글
===================== */
headerProfileBtn?.addEventListener("click", () => {
    profileDropdown?.classList.toggle("hidden");
});



/* =====================
    회원정보 수정 이동
===================== */
editInfoBtn?.addEventListener("click", () => {
    console.log("회원정보 수정 이동");

    // userUpdate.html 로 이동
    window.location.href = "../html/userUpdate.html";
});



/* =====================
    비밀번호 수정 이동
===================== */
editPwBtn?.addEventListener("click", () => {
    console.log("비밀번호 수정 이동");

    // userPwUpdate.html 로 이동
    window.location.href = "../html/passwordUpdate.html";
});



/* =====================
    로그아웃 (DELETE /auth)
===================== */
logoutBtn?.addEventListener("click", () => {

    console.log("로그아웃 버튼 클릭됨");

    fetch("http://localhost:8080/auth", {
        method: "DELETE", //<- 콤마 오타?
        credentials: "include",
    })
    .then(res => res.json())
    .then(response => {
        console.log("응답:", response);

        // 로그아웃 성공 후 로그인 페이지로 이동
        setTimeout(() => {
            window.location.href = "../html/signIn.html";
        }, 3000);
    })
    .catch(err => {
        console.error("요청 오류:", err);
    });

});
