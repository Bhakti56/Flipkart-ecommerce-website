letgetUserdata = JSON.parse(localStorage.getItem("usersdata")) || [];

l
function Signin(){
    let mobile= document.getElementById("mobile").Value;

    let password = document.getElementById("pass").value;
    let count = 0;
    if(mobile.length!==10)
    {
        alert("Mobile number should be of 10 digits")
    }
    else if(mobile.length!==10)
    {
        alert("Enter mobile number")
    }
    for(let i=0;i<getUsersdata.length;i++)
    {
        if(mobile == getUsersdata[i].mobile)
        {
            if(password == getUsersdata[i].password)
            {
                alert("Sign in successful");
                window.location.href = "index.html"
            }
            else{
                alert("Invalid password");
            }
        }
        else{
            count++;
        }
    }

    if(count == getUsersdata.length)
    {
        alert("user is not registered, Sign up to continue")
        window.location.href = "signup.html"
    }
}