import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import  styles from './App.module.css'
import Taskform from './components/Taskform'
import TaskList from './components/TaskList'
import type { ITask } from './interfaces/ITask'
import Modal from './components/Modal'
function App() {
  
  const [taskList, setTaskList] = useState<ITask[]>([])
  const [taskToUpdate, setTaskToUpdate] = useState<ITask | null>(null)




  const deleteTask = (id: number) =>{
    setTaskList(taskList.filter(task =>{
      return task.id !== id
    }))
  }

  const hideOrShowModal = (dispaly : boolean) => {
    const modal = document.getElementById('modal')
    
    if(dispaly){
      modal?.classList.remove("hide")
    } else {
      modal?.classList.add("hide")
    }
  }

  const editTask = ( task: ITask) : void => {
    hideOrShowModal(true)
    setTaskToUpdate(task)
  }

  const updateTask = (id: number, title: string, difficulty: number) => {

    const updatedTask : ITask = {id, title, difficulty}

    const updatedItems = taskList.map((task) => {
      return task.id === updatedTask.id ? updatedTask : task
    })

    setTaskList(updatedItems)

    hideOrShowModal(false)

  }


  return (
    <div>

        <Modal children={<Taskform btnText='Editar tarefa' taskList={taskList} 
         task = {taskToUpdate} handleUpdate={updateTask}/>}/>
        <Header/>

          <main className={styles.main}>
            <div>
              <h2>O que voce vai fazer</h2>
              <Taskform 
              btnText='Criar Tarefa' taskList={taskList} setTaskList={setTaskList}
              />
            </div>
            <div>
              <h2>Suas tarefas</h2>
              <TaskList taskList={taskList} handleDelete={deleteTask} handleEdit = {editTask}/>
            </div>
          </main>
        <Footer/>

     
    </div>
  )
}

export default App
