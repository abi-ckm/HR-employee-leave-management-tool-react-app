function applyLeave(){


let data={

employee_id:
document.getElementById("emp").value,


start_date:
document.getElementById("start").value,


end_date:
document.getElementById("end").value,


reason:
document.getElementById("reason").value


};



fetch("http://localhost:5000/apply-leave",{


method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(data)


})


.then(res=>res.text())

.then(result=>{

alert(result);

});


}