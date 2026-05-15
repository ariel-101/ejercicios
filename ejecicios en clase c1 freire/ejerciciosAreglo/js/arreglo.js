//<script>
    //let vector3 = [4,5,6,9,10]
    //console.log ( 'vector 03', vector3)
   // console.log ( vector3)
  //  vector3[0] = 100
   // vector3.push 
// </script>

 // control de inventario 

const selecDimencion = document.getElementById('id-select-dimension')
const btnCargarPrecios = document.getElementById('id-btn-cargar-presios')
const btnPresentar = document.getElementById('id-btn-presentar')
const txtPresentar = document.getElementById('id-txt-prsentar')
const btnCalcularTotal = document.getElementById('id-btn-calcular')
const txtTotal = document.getElementById('id-txt-total')

let vectorPresio=[]

btnCargarPrecios.addEventListener('click' , function (e){
    const dimension = selecDimencion
    cargarPresios(dimension)
    console.log(vectorPresio)
})

btnPresentar.addEventListener('click', function(e){
    txtPresentar = vectorPresio.join('')
})

btnCalcularTotal.addEventListener('click', function(e){
    txtTotal = calcularTotal()
})

function cargarPresios(dimension){
    for( let i=0; i < dimension; i++){
        vectorPresio[i] = parseFloat((Math.random() * 1000).toFixed(2))

    }
}
function calcularTotal(){
    let total = 0 

    for ( let i=0 ; i < vectorPresio.length ; i++){
        total =total + vectorPresio[i]
    }
    return total
}