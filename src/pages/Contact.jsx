import {useState} from "react";

function Contact(){

const [form,setForm]=useState({
name:"",
email:"",
message:""
});

const [errors,setErrors]=useState({});

function validate(){

let err={};

if(!form.name) err.name="Name required";

if(!form.email.includes("@")) err.email="Valid email required";

if(form.message.length<10) err.message="Minimum 10 characters";

return err;

}

function handleSubmit(e){

e.preventDefault();

const validation=validate();

if(Object.keys(validation).length>0){
setErrors(validation);
}else{
alert("Feedback submitted!");
setForm({name:"",email:"",message:""});
setErrors({});
}

}

function handleChange(e){

setForm({...form,[e.target.name]:e.target.value});

}

return(

<div className="card">

<h2>Contact Us</h2>

<form onSubmit={handleSubmit}>

<input
name="name"
placeholder="Name"
value={form.name}
onChange={handleChange}
/>
{errors.name && <p className="error">{errors.name}</p>}

<input
name="email"
placeholder="Email"
value={form.email}
onChange={handleChange}
/>
{errors.email && <p className="error">{errors.email}</p>}

<textarea
name="message"
placeholder="Message"
value={form.message}
onChange={handleChange}
/>
{errors.message && <p className="error">{errors.message}</p>}

<button className="btn">Submit</button>

</form>

</div>

);

}

export default Contact;