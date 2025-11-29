// console.log(document.getElementById("user_name").value);

let submitbtn = document.getElementById("user_submit_form");
submitbtn.addEventListener("click",()=>{
    event.preventDefault();
  let username =  document.getElementById("user_name").value;
  console.log(username);
  
     let userdateofbirth =  document.getElementById("user_dob").value;
     let useremail =  document.getElementById("user_email").value;
     let userpassword =  document.getElementById("user_password").value;
     let usergender =  document.getElementById("user_gender").value;
     let usereducation =  document.getElementById("user_education").value;
     

       console.log(userdateofbirth);
       console.log(useremail);
       console.log(userpassword);
       console.log(usergender);
       console.log(usereducation);
       
   let userdata = {
    name : username,
    password : userpassword,
    email :useremail,
    dateofbirth :userdateofbirth,
    gender :usergender,
    education : usereducation,
   }

   console.log(userdata);





})


































