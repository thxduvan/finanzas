const { fork } = require("node:cluster")
const { FORMERR } = require("node:dns")

let monto = document.getElementById("monto")
let fecha = document.getElementById("fecha")
const categoria = document.getElementById('categoria')
const gastos = document.getElementById(`gastos`)



fetch('http://localhost:4000/api/categoria')
    .then(respuesta => respuesta.json())
        .then(datos => {

            for (i=0;i < datos.length; i ++){
                categoria.innerHTML += `<option value ="${[datos[i].id_categoria]}">${datos[i].nombre} </option>`
            }
        })

fetch(`http://localhost:4000/api/gastos`)
    .then(respuesta => respuesta.json())
        .then(gas => {
            for(i=0; i <gas.length; i ++){
                gastos.innerHTML +=
            `<div class="registro gasto">
                <div class="informacion">
                    <span class="monto-valor">$${gas[i].monto}</span>
                    <span class="categoria-valor">${gas[i].nombre}</span>
                    
                </div>
                <div class="acciones">
                    <button class="accion">editar</button>
                    <button class="accion">eliminar</button>
                </div>
            </div>`
            }
        })

        function guardarGasto(){
            
            const formulario = {
            monto: monto.valueAsNumber,
            fecha: fecha.value,
            ategoria: categoria.value}

            fetch("http://localhost:4000/api/gastos",{
                method: 'POST',
                headers: {
                    'content-Type':'aplication/json'
                },
                body: JSON.stringify(formulario)
            })

            console.log(formulario)
        }

