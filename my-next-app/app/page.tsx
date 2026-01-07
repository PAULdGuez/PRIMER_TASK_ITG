'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Task = {
  id: number
  title: string
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  // NUEVO: estado para el input
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    const fetchTasks = async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')

      if (!error) {
        setTasks(data || [])
      }

      setLoading(false)
    }

    fetchTasks()
  }, [])

  // NUEVO: función para agregar tarea
  const addTask = async () => {
    if (newTask.trim() === '') return

    const { data, error } = await supabase
      .from('tasks')
      .insert([{ title: newTask }])
      .select()
      .single()

    if (!error && data) {
      setTasks([...tasks, data])
      setNewTask('')
    }
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Lista de tareas</h1>

      {/* NUEVO: input + botón */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nueva tarea"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask} style={{ marginLeft: '10px' }}>Agregar</button>
      </div>

      {loading && <p>Cargando...</p>}

      {!loading && tasks.length === 0 && (
        <p>No hay tareas aún</p>
      )}

      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </main>
  )
}
