console.log("todolist")

const Data = document.getElementById("Login");
const Save = document.getElementById("Save");

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
if(Data){
    Save.addEventListener("click", () => {
        alert(Data.value)

        const myTodo = {
            id: getRandomInt(1,100000000000),
            name: Data.value
        }

        
        const currentTodoStr = localStorage.getItem("todo");

        //đã tồn tại todo trước đấy
        if(currentTodoStr){
            //convert string to object
            const currentTodo = JSON.parse(currentTodoStr)

            //push thêm todo
            currentTodo.push(myTodo)
            localStorage.setItem("todo", JSON.stringify(currentTodo))
        }
        else{
            localStorage.setItem("todo", JSON.stringify([myTodo]))
        }
        //success
        window.location.href = "success.html"
    })
}

const toDoTable = () => {
    const todoListStr = localStorage.getItem("todo");
    if(todoListStr) {
        const todoList = JSON.parse(todoListStr);
        console.log(todoList)

         //insert data to html
        const tbody = document.querySelector("#todolist tbody");
        if(todoList && todoList.length){
        todoList.forEach((todo, index) => {
                tbody.innerHTML += `
                <tr>
                <td>${todo.id}</td>
                <td>${todo.name}</td>
                <td>
                    <button 
                    data-id=${todo.id} 
                    class="button-delete">
                    Xoá
                    </button></td>
            </tr>
                `
        })
    }
    }
}
toDoTable()

const deleteBtn = document.querySelectorAll(".button-delete");
if(deleteBtn){
    deleteBtn.forEach((btn, index) =>{
        console.log(btn, index)
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            alert(id)
            handleDeleteTodo(id)
        })
    })
}

const handleDeleteTodo = (id) =>{
     const todoListStr = localStorage.getItem("todo");
     if(todoListStr){
        const todoList = JSON.parse(todoListStr);

        const newTodo = todoList.filter((todo, index) => todo.id + "" !== id);

        localStorage.setItem("todo", JSON.stringify(newTodo));
        window.location.reload();
     }
}


