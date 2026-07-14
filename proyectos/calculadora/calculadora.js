function sumar(){
    let var1 = document.getElementById("var1").value;
    let var2 = document.getElementById("var2").value;
    let suma = parseInt(var1) + parseInt(var2);
    //alert(sumar);
    document.getElementById("resultado").value = suma;
}

function restar(){
    let var1 = document.getElementById("var1").value;
    let var2 = document.getElementById("var2").value;
    //console.log(var1);
    //console.log(var2);
    //alert(var1);
    //alert(var2);
    let resta = parseInt(var1) - parseInt(var2);
    //alert(sumar);
    document.getElementById("resultado").value = resta;
}

function multi(){
    let var1 = document.getElementById("var1").value;
    let var2 = document.getElementById("var2").value;
    //console.log(var1);
    //console.log(var2);
    //alert(var1);
    //alert(var2);
    let multip = parseInt(var1) * parseInt(var2);
    //alert(sumar);
    document.getElementById("resultado").value = multip;
}

function dividir(){
    let var1 = document.getElementById("var1").value;
    let var2 = document.getElementById("var2").value;
    //console.log(var1);
    //console.log(var2);
    //alert(var1);
    //alert(var2);
    let div = parseInt(var1) / parseInt(var2);
    //alert(sumar);
    document.getElementById("resultado").value = div;
}


var elementos = document.getElementsByTagName('input');

limpiar.onclick = (e)=> { 
  e.preventDefault();
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].value='';          
  }
}
