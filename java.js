let errMsg = document.getElementById('errMsg');

let addTodo = document.getElementById('btn');

let emptyUl = document.getElementById('list');

let input = document.getElementById('input');

addTodo.addEventListener('click', (e)=>{
    e.preventDefault();
    let list;

    if (input.value === '') {
        errMsg.innerHTML = `please add a "to-do"`;
        input.style.border = 'solid 2px red';

        setTimeout(() => {
            errMsg.innerHTML = '';
        }, 3000);


        
    }else{

        list = document.createElement('li')
        list.innerHTML = input.value;
        console.log(list);
        
        emptyUl.appendChild(list);
        input.value = '';


        list.addEventListener('click', ()=>{
            list.style.color = 'green';
            list.style.textDecoration = 'line-through';


        });

        list.addEventListener('dblclick', ()=>{
            list.style.display = 'none'
        })


        
    }
})