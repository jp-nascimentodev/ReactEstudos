import {useState, ChangeEvent, useEffect} from 'react'



import styles from './TaskForm.module.css'
import type { ITask } from '../interfaces/ITask'


interface Props {
    btnText : string
    taskList : ITask[]
    setTaskList : React.Dispatch<React.SetStateAction<ITask[]>>
    task: ITask | null
    handleUpdate?(id: number, title: string, difficulty: number) : void
}

const Taskform = ({btnText, taskList, setTaskList, task, handleUpdate}: Props) => {

    const [id, setId] = useState<number>(0)
    const [title, setTitle] = useState<string>('')
    const [difficulty, setDifficulty] = useState<number>(0)

    useEffect(()=>{

        if(task){
            setId(task.id)
            setTitle(task.title)
            setDifficulty(task.difficulty)
        }
    },[task])


    const addTaskHandler = (e: ChangeEvent<HTMLFormElement>) => { 
        e.preventDefault()
        
        if(handleUpdate){
            handleUpdate(id, title, difficulty)


        }else{
            const id = Math.floor(Math.random() * 1000)
            const newTask: ITask = 
            {id, title, difficulty}

            setTaskList!([...taskList, newTask])   

            setTitle('')
            setDifficulty(0)
        }

     
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        if(e.target.name === 'title'){
            setTitle(e.target.value)
        }

        if(e.target.name === 'difficulty'){
            setDifficulty(parseInt(e.target.value))
        }

        console.log(title, difficulty)
    }

  return (
    <form onSubmit={addTaskHandler} className={styles.form}>
        <div className={styles.input_container}>
            <label htmlFor="title">Titulo</label>
            <input type="text" name="title" placeholder='Titulo da tarefa' onChange={handleChange} value={title}/>
        </div>

        <div className={styles.input_container}>
            <label htmlFor="difficulty">Dificuldade:</label>
            <input type="text" name="difficulty" placeholder='Titulo da tarefa' onChange={handleChange} value={difficulty}/>
        </div>

        <input type="submit" value={btnText} />
    </form>
  )
}

export default Taskform