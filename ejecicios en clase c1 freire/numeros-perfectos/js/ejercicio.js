const btn_generar = document.getElementById("btn_generar");
const txt_respuesta = document.getElementById("txt_respuesta");

btn_generar.addEventListener('click', function(e){
    txt_respuesta.value = generar_numeros_perfectos_vector();
});

function generar_numeros_perfectos_vector(){
    let vector = [];
    let primo = 2;

    let primer_perfecto = calcular_perfecto(primo);
    vector.push(primer_perfecto);

    for (primo = 3; primo <= 7; primo += 2){
        let numero_perfecto = calcular_perfecto(primo);
        vector.push(numero_perfecto);
    }

    return vector.join(', ');
}

function calcular_perfecto(primo){
    let respuesta = 2 ** (primo - 1) * ((2 ** primo) - 1);
    return respuesta;
}