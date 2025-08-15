const form=document.getElementById('form');
const email=document.getElementById('email');
const button=document.getElementById('button');

form.addEventListener('submit' ,(e)=> {
  e.preventDefault();
  validate();
})

function validate() {
  const emailValue=email.value.trim();
  if(emailValue==='') {
    setError(email,'Email connot be empty!')
  }else if(!isEmail(emailValue)){
    setError(email,'please provide valide email address')
  }else{
    setSuccess(email)
  }
 
}

function setError() {

}

function setSuccess() {

}

function isEmail(email){
  return  /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)
}