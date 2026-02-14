import { useReducer, useState } from 'react'

const HookuseReduce = () => {
    const initialTasks = [
        { id: 1, text: "Fazer alguma coisa" },
        { id: 2, text: "Fazer outra coisa" }
    ]

    const [taskText, setTaskText] = useState("")

    // 1. Reducer agora é uma função PURA (só manipula a lista, não limpa input)
    const taskReducer = (state, action) => {
        switch (action.type) {
            case "ADD":
                const newTask = {
                    id: Math.random(),
                    text: action.payload // 2. Recebe o texto via payload (ação)
                }
                return [...state, newTask]
            case "DELETE":
                return state.filter((task) => task.id !== action.id)
            default:
                return state
        }
    }

    const [tasks, dispatchTasks] = useReducer(taskReducer, initialTasks)

    const handleSumbit = (e) => {
        e.preventDefault()
        
        // 3. Envia o texto para o reducer
        dispatchTasks({ type: "ADD", payload: taskText })
        
        // 4. Limpa o input AQUI, fora do reducer
        setTaskText("")
    }

    const removeTask = (id) => {
        dispatchTasks({ type: "DELETE", id })
    }

    return (
        <div>
            <h2>Tarefas:</h2>
            <form onSubmit={handleSumbit}>
                <input 
                    type="text" 
                    onChange={(e) => setTaskText(e.target.value)} 
                    value={taskText} 
                />
                <input type="submit" value="Enviar" />
            </form>
            {/* Adicionei uma UL para o HTML ficar semanticamente correto */}
            <ul>
                {tasks.map((task) => (
                    <li 
                        key={task.id} 
                        onDoubleClick={() => removeTask(task.id)}
                        style={{cursor: 'pointer', userSelect: 'none'}} // Ajuda visual
                    >
                        {task.text} (Clique duplo para deletar)
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default HookuseReduce