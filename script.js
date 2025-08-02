
function calcular(){
    let num=Number (document.getElementById("numero").value);
    switch(num){
        case 0:
            document.getElementById("respuesta").innerHTML= "El dia es Domingo";
            break;

        case 1:
            document.getElementById("respuesta").innerHTML= "El dia es Lunes";
            break;

        case 2:
            document.getElementById("respuesta").innerHTML= "El dia es Martes";
            break;
        
        case 3:
            document.getElementById("respuesta").innerHTML= "El dia es Miercoles";
            break;

        case 4:
            document.getElementById("respuesta").innerHTML= "El dia es Jueves";
            break;

        case 5:
            document.getElementById("respuesta").innerHTML= "El dia es Viernes";
            break;

        case 6:
            document.getElementById("respuesta").innerHTML= "El dia es Sabado";
            break;
        
        default:
            document.getElementById("respuesta").innerHTML="El dia no existe"    
    }
}