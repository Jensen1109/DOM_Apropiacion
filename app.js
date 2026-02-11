const parrafo = document.querySelector("p");
const portByClass = document.querySelector(".parrafo");
const NodoElemento = document.querySelectorAll("p");
const documento = document.querySelector('#documento');
const Curso = document.createElement('p');
const body  = document.querySelector('body');
const formulario = document.querySelector('#formulario')
const nombre = document.querySelector('#nombre');
const tareas = document.querySelector('#tareas')
const cuerpo = document.querySelector('#area')


// console.log(document);



// console.log(parrafo);

// parrafo.textContent = "jensen";


// console.log(portByClass);

// portByClass.textContent = "jensen";



// console.log(NodoElemento);   

// // for(let i =0; i<NodoElemento ;i++)
// // {
// //     console.log(NodoElemento);
    
// // }


// documento.textContent = 1098070660


// Curso.textContent = 2994281


// body.appendChild(Curso)


// documento.addEventListener('click', ()=>
// {
//     // alert("soy un click")
//     // body.classList.add('bg')
//     body.classList.toggle('bg')
// })


formulario.addEventListener('submit', (event)=>
{
    event.preventDefault();
    console.log(nombre.value);
    if (nombre.value== "")
    {
        alert("campo vacio , llenelo")
        nombre.classList.add('error')
    }
    else
    {
        nombre.classList.remove('error')
        cuerpo.classList.remove('error')
        const tarea1 = document.createElement('p')
        tarea1.textContent = nombre.value
        tareas.appendChild(tarea1)
        const tarea2= document.createElement('p')
        tarea2.textContent= cuerpo.value 
        tareas.appendChild(tarea2)

        // let tarea = document.createElement('p')
        // alert(`hola ${nombre.value}`)
        // tarea.appendChild(tareas)
    }
    nombre.value = '';
    cuerpo.value = '';
})
