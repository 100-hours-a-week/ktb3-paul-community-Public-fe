

/*******************************************
 * 회원가입 페이지 JS (auth.js)
 *******************************************/


/* ========================
   2) 버튼 클릭 이벤트
   ======================== */


   //회원가입 클릭
document.getElementById("joinBtn").addEventListener("click", () => {
    console.log("회원가입 버튼 클릭됨");
    // TODO: 서버 전송 로직 추가 자리

        //1. Json변환
    const emailInput = document.getElementById("emailInput").value;
    const passWordInput = document.getElementById("passWordInput").value;
    const passWordCheckInput = document.getElementById("passWordCheckInput").value;
    const nicknameInput = document.getElementById("nicknameInput").value;
    const userModeInput = document.getElementById("userModeInput").value;
    //const userModeInput = document.getElementById("userModeInput").value;


    const reqData = {
        email : emailInput,
        passWord : passWordInput,
        userName : nicknameInput,
        userMode : userModeInput
    };  

    //2. fetch api요청
    fetch("http://localhost:8080/users", {
        method: "POST",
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
            window.location.href = "../html/signIn.html";
        }, 3000);


    })
    .catch(err => {
        console.error("요청 실패:", err);
    });

});





document.getElementById("goToLoginBtn").addEventListener("click", () => {
    console.log("로그인 페이지 이동");
    // TODO: 이동 로직 추가 예정
    window.location.href = "../html/signIn.html";
});

document.getElementById("backBtn").addEventListener("click", () => {
    console.log("뒤로가기 버튼 클릭됨");
    // TODO: history.back() 혹은 페이지 이동
});


/* ========================
   3) 이미지 첨부 이벤트
   ======================== */

/* 프로필 동그라미 클릭 → 숨겨진 input 클릭 */
document.getElementById("profileInput").addEventListener("click", () => {
    document.getElementById("profileInput").click();
    console.log("동그라미 클릭됨");
});

/* 프로필 input 변경 → 이미지 미리보기 */
document.getElementById("profileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const circle = document.getElementById("profileInput");
        circle.innerHTML = ""; // + 텍스트 제거
        const img = document.createElement("img");
        img.src = event.target.result;
        circle.appendChild(img);
    };

    reader.readAsDataURL(file);

    console.log("프로필 이미지 업로드됨:", file.name);
});
