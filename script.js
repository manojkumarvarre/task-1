const contactForm = document.getElementById("contactform");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let isValid=true;
   console.log(document.getElementById("name").value);
   const nameText= document.getElementById("name").value.trim();
   const nameError = document.getElementById("nameError");
   
   
   if(nameText==""){
    isValid = false;
     nameError.textContent = "please enter your name";
   }
      else{
        nameError.textContent = "";
        
       
}
console.log(document.getElementById("email").value);
const emailText= document.getElementById("email").value.trim();
const emailError = document.getElementById("emailError");

if(!emailText.includes("@") || !emailText.includes(".")){
  isValid = false;
    emailError.textContent = "please enter a valid email";
}
else{
    emailError.textContent = "";
}
console.log(document.getElementById("message").value);
const messageText= document.getElementById("message").value.trim();
const messageError = document.getElementById("messageError");

if(messageText.length<10){
  isValid = false;
    messageError.textContent = "please enter your message";
}
else{
    messageError.textContent = "";
}

const formSuccess=document.getElementById("formSuccess");
 if(isValid){
  formSuccess.textContent="message sent succesfully";
 }
 else{
  formSuccess.textContent="";
 }
});