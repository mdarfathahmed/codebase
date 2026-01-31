const enterTodo = document.querySelector("input")
const addtodo = document.querySelector("addtodo")
const todoList = document.getElementById("todoList")
function addTodo() {
    //taking input value from the user and storing it in the variable
    let inpVal = enterTodo.value
    //popup for the value to enter when user clicks the button incase he doesn't enter any todo 
    if (inpVal.trim() === "" || inpVal === null) {
        alert("Please enter a todo")
        return
    }
    //creating list and appending in the todo list(ul)
    let li = document.createElement("li")
    todoList.append(li)
    li.innerText = inpVal

    //creating the delete button for deleting the todo 
    let deleteTodo = document.createElement("button")
    deleteTodo.setAttribute("id", "deletetodo")
    deleteTodo.setAttribute("title", "delete")
    deleteTodo.innerHTML = "🗑️"
    //appending the delete button in the li's
    li.append(deleteTodo)
    li.setAttribute("class", "liStyle")

    // delete functionality
    deleteTodo.addEventListener("click", () => {
        // if (confirm("Are you sure?")) {
            todoList.removeChild(li)
        // }
    })

    // // todo completed?
    // li.addEventListener("click", () => {
    //     li.classList.toggle("completed")
    // })

    // edit functionality
    //creating another button for the editing the todo lists
    let editBtn = document.createElement("button")
    editBtn.setAttribute("id", "editbtn")
    editBtn.setAttribute("title", "edit")
    editBtn.innerText = "✏️"
    li.append(editBtn)

    //edit button for editing the todo list when user clicks the prompt will be opened to edit
    editBtn.addEventListener("click", () => {
        let newText = prompt("Edit todo", li.firstChild.textContent)
        if (newText && newText.trim() !== "") {
            li.firstChild.textContent = newText
        }
    })

    // clear the input after a todo
    enterTodo.value = ""
}


{
    let arr = [1, 2, 3, 2, 4, 1, 5, 1, 4]
    //i want to count the frequency of each element in the array

    let counter = arr.reduce((count, num) => {
        count[num] = (count[num] || 0) + 1
        return count
    }, {})
    console.log(counter);
}
