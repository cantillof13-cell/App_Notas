let  notes= []
const savedNotes = localStorage.getItem('notes')

if (savedNotes){
    notes =JSON.parse (savedNotes)
}
else {
    notes  = [{ nota: 'Mi primer nota' , completed: false}]
}
const text = document.getElementById ("text")
const add = document.getElementById("add")
const list = document.getElementById("list")
const allBtn = document.getElementById('all')
const completedBtn = document.getElementById('completed')
const pendingBtn = document.getElementById('pending')
let filter = 'all'


function saveNotes(){
    localStorage.setItem('notes', JSON.stringify(notes))
}
function render() {
    list.innerHTML =''
    let filteredNotes = notes

    if (filter === 'completed') {
    filteredNotes = notes.filter(nota => nota.completed)
    }

    if (filter === 'pending') {
    filteredNotes = notes.filter(nota => !nota.completed)
    }

   filteredNotes.forEach((nota,index) => {
        const li = document.createElement ('li')

        const checkbox =document.createElement('input')
        checkbox.type ='checkbox'
        checkbox.checked = nota.completed
        checkbox.addEventListener('change', () =>{
            nota.completed =!nota.completed
            saveNotes()
            render()
        })

        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = ' Eliminar ⚔️'

        
        const span =document.createElement('span')
        span.textContent =nota.nota

        li.appendChild(checkbox)
        li.appendChild(span)
        li.appendChild(deleteBtn)
        list.appendChild (li)
        
       if (nota.completed) {
        span.style.textDecoration = 'line-through'
         span.style.color = 'gray'
}
        
deleteBtn.addEventListener('click', () => {
    notes.splice(index, 1)
    saveNotes()
    render()
})
        
    });
}

allBtn.addEventListener('click', () => {
    filter = 'all'
    render()
})

completedBtn.addEventListener('click', () => {
    filter = 'completed'
    render()
})

pendingBtn.addEventListener('click', () => {
    filter = 'pending'
    render()
})


add.addEventListener(`click`,()=> {
    const transform = text.value.trim() 
    if (!transform){
        alert ("No puedes agregar una nota vacia")
    }
    notes.push({nota: transform , completed : false})
    text.value =""
    saveNotes()
    console.log (notes)
    
    render()
})
render()    