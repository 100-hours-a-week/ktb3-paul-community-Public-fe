/********************************************
 * 회원정보 수정 페이지 (member.js)
 ********************************************/



/* =====================
    프로필 이미지 업로드
===================== */
const profileCircle = document.getElementById("profileCircle");
const profileInput = document.getElementById("profileInput");

/*
profileChangeBtn?.addEventListener("click", () => {
    profileInput.click();
});
*/

profileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
        document.getElementById("currentProfileImg").src = ev.target.result;
    };
    reader.readAsDataURL(file);

    console.log("프로필 변경됨:", file.name);
});




/* =====================
    버튼 클릭 이벤트
===================== */
userUpdateBtn?.addEventListener("click", () => {
    console.log("회원정보 수정 버튼 클릭됨");

    // TODO: 서버 전송 로직 추가 자리

    //1. Json변환
    const nicknameInput = document.getElementById("nicknameInput").value;


    const reqData = {
        userName : nicknameInput,
    };  

    //2. fetch api요청
    fetch("http://localhost:8080/users", {
        method: "PATCH",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(reqData)  // 바디 json데이터
    })
    .then(response => response.json()) // 서버 응답 JSON 파싱
    .then(data => {
        console.log("응답:", data);

        // 성공 시 페이지 이동
        setTimeout(() => {
            window.location.href = "../html/userUpdate.html";
        }, 3000);


    })
    .catch(err => {
        console.error("요청 실패:", err);
    });

});








//회원탈퇴
withdrawBtn?.addEventListener("click", () => {
    console.log("회원탈퇴 버튼 클릭됨");
    withdrawModal.classList.remove("hidden");
});

withdrawCancelBtn?.addEventListener("click", () => {
    withdrawModal.classList.add("hidden");
});

withdrawConfirmBtn?.addEventListener("click", () => {
    console.log("회원 탈퇴 확인 클릭됨");
    // TODO: 서버 탈퇴 요청 넣을 자리
});
