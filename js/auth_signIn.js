// auth.js



function authCheck(){
    fetch("http://localhost:8080/auth/check", {
            method: "GET", 
            credentials: "include",
        })
        .then(res => res.json())
        .then(response => {
            console.log("응답:", response);

        })
        .catch(err => {
            console.error("요청 오류:", err);
        });
}




// 2) 일반 버튼 클릭 이벤트(로그인 버튼)
document.getElementById("loginBtn").addEventListener("click", () => {
    console.log("로그인 버튼 클릭됨");


    const emailInput = document.getElementById("emailInput").value;
    const passWordInput = document.getElementById("passWordInput").value;

    const reqData = {
        email : emailInput,
        passWord : passWordInput
    };  

    /* 


    //폼데이터 방식
    fetch("http://localhost:8080/auth/signIn-process", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            email: emailInput,          // name="email"
            passWord: passWordInput     // name="passWord"
        })
    })


    //Json 방식
    fetch("http://localhost:8080/auth", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(reqData)
    })
    */



    //2. fetch api요청
    fetch("http://localhost:8080/auth/signIn-process", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            email: emailInput,          // name="email"
            passWord: passWordInput     // name="passWord"
        })
    })
    .then(response => response.json()) // 서버 응답 JSON 파싱
    .then(data => {
        console.log("응답:", data);


        
        if(data.message=="로그인 화면 반환"){

            authCheck();

            setTimeout(() => {
                window.location.href = "../html/signIn.html";
            }, 3000);            

        }else if(data.message=="기본 페이지 반환"){

            authCheck();
            /*
            setTimeout(() => {
                window.location.href = "../html/signUp.html";
            }, 3000); */
        }

        //window.location.href = "../html/postList.html";



    })
    .catch(err => {
        console.error("요청 실패:", err);
    });


    
});







