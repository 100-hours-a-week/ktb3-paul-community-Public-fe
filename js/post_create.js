/********************************************
 * 게시글 작성 JS (post_create.js)
 ********************************************/



/* =====================
    뒤로가기
===================== */
backBtn?.addEventListener("click", () => {
    console.log("뒤로가기 클릭");
});










/* =====================
    게시글 작성 버튼
===================== */
postSubmitBtn?.addEventListener("click", () => {
    console.log("게시글 작성 완료 버튼 클릭됨");

    //1. Json변환
    const postTitleInput = document.getElementById("postTitleInput").value;
    const postContentInput = document.getElementById("postContentInput").value;
        //이미지처리 추가   

    const reqData = {
        title : postTitleInput,
        content : postContentInput
    };

    //2. fetch api요청
    fetch("http://localhost:8080/posts", {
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
        window.location.href = "../html/postList.html";
        


    })
    .catch(err => {
        console.error("요청 실패:", err);
    });

});

























/* =====================
    이미지 업로드
===================== */
postImageInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        console.log("이미지 파일 선택됨:", file.name);
        // TODO: 미리보기 추가 가능
    }
});

































/* =====================
    입력 이벤트
===================== */
postTitleInput?.addEventListener("input", (e) => {
    console.log("제목 입력:", e.target.value);
});

postContentInput?.addEventListener("input", (e) => {
    console.log("내용 입력:", e.target.value);
});

