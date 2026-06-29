function login(){
    var studentCode = document.getElementById("studentCode").value;
    var password = document.getElementById("password").value;

    if(studentCode == "2231464" && password == "U1F36951"){
        document.getElementById("loader").style.display="block";
        document.getElementById("loginForm").style.opacity="30%";
        setTimeout(function(){
            window.location.href = "Home.html";
        }, 3000);
    }else{
        alert("كود الطالب او كلمة المرور غير صحيحة");
        window.location.href = "drop.html";
    }
}