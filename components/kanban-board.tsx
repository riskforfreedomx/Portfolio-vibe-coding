"use client"

import { useState, type DragEvent, type FormEvent } from "react"
import { Plus, GripVertical, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type ColumnId = "todo" | "inprogress" | "done"

type Task = {
  id: string
  content: string
  column: ColumnId
}

type Column = {
  id: ColumnId
  title: string
}

const columns: Column[] = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "done", title: "Done" },
]

const initialTasks: Task[] = [
  { id: "task-1", content: "Vytvořit portfolio", column: "todo" },
  { id: "task-2", content: "Napsat motivační dopis", column: "todo" },
  { id: "task-3", content: "Příprava na pohovor", column: "inprogress" },
  { id: "task-4", content: "Nastudovat Vibe Coding", column: "done" },
]

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [newTask, setNewTask] = useState("")
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<ColumnId | null>(null)

  function handleAddTask(e: FormEvent) {
    e.preventDefault()
    const content = newTask.trim()
    if (!content) return
    setTasks((prev) => [
      ...prev,
      { id: `task-${Date.now()}`, content, column: "todo" },
    ])
    setNewTask("")
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function handleDragStart(id: string) {
    setDraggedId(id)
  }

  function handleDragEnd() {
    setDraggedId(null)
    setDragOverColumn(null)
  }

  function handleDragOver(e: DragEvent, columnId: ColumnId) {
    e.preventDefault()
    if (dragOverColumn !== columnId) setDragOverColumn(columnId)
  }

  function handleDrop(e: DragEvent, columnId: ColumnId) {
    e.preventDefault()
    if (!draggedId) return
    setTasks((prev) =>
      prev.map((task) =>
        task.id === draggedId ? { ...task, column: columnId } : task,
      ),
    )
    setDraggedId(null)
    setDragOverColumn(null)
  }

  return (
    <section id="kanban" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ukázka: Moderní Kanban Board
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Plně funkční nástroj pro správu úkolů s přetahováním. Přidejte úkol a
            přesuňte ho mezi sloupci.
          </p>
        </div>

        <form
          onSubmit={handleAddTask}
          className="mx-auto mb-10 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Nový úkol..."
            aria-label="Nový úkol"
            className="h-12 flex-1 rounded-xl border border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-neon/50 focus:outline-none focus:ring-2 focus:ring-neon/30"
          />
          <Button
            type="submit"
            className="h-12 gap-2 bg-neon px-6 text-base font-semibold text-neon-foreground shadow-[0_0_30px_-5px_rgb(57_255_20/60%)] hover:bg-neon/90"
          >
            <Plus className="size-5" />
            Přidat úkol
          </Button>
        </form>

        <div className="grid gap-6 md:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = tasks.filter((t) => t.column === column.id)
            const isOver = dragOverColumn === column.id
            return (
              <div
                key={column.id}
                onDragOver={(e) => handleDragOver(e, column.id)}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={(e) => handleDrop(e, column.id)}
                className={`flex flex-col rounded-2xl border bg-muted/40 p-4 transition-colors duration-200 ${
                  isOver
                    ? "border-neon/60 bg-neon/5 shadow-[0_0_40px_-12px_rgb(57_255_20/45%)]"
                    : "border-border"
                }`}
              >
                <div className="mb-4 flex items-center justify-between px-1">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-foreground">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-neon"
                    />
                    {column.title}
                  </h3>
                  <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="flex min-h-32 flex-1 flex-col gap-3">
                  {columnTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => handleDragStart(task.id)}
                      onDragEnd={handleDragEnd}
                      className={`group flex cursor-grab items-center gap-2 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:border-neon/40 active:cursor-grabbing ${
                        draggedId === task.id
                          ? "opacity-50 ring-2 ring-neon/60"
                          : "opacity-100"
                      }`}
                    >
                      <GripVertical className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-neon" />
                      <span className="flex-1 text-pretty text-sm leading-relaxed text-foreground">
                        {task.content}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        aria-label={`Smazat úkol ${task.content}`}
                        className="shrink-0 rounded-md p-1 text-muted-foreground opacity-0 transition-all hover:text-neon focus-visible:opacity-100 group-hover:opacity-100"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}

                  {columnTasks.length === 0 && (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-border/70 p-6 text-center text-xs text-muted-foreground">
                      Přetáhněte úkol sem
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
