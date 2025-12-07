/********************************************
 * 비밀번호 수정 페이지 JS
 ********************************************/



/* =====================
    텍스트 입력 이벤트
===================== */
passwordInput?.addEventListener("input", (e) => {
    console.log("password input:", e.target.value);
});

passwordCheckInput?.addEventListener("input", (e) => {
    console.log("password check input:", e.target.value);
});

/* =====================
    버튼 클릭 이벤트
===================== */
passwordUpdateBtn?.addEventListener("click", () => {
    console.log("비밀번호 수정 버튼 클릭됨");
    // TODO: 이후 fetch 적용
});
