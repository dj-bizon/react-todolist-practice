export default function TaskItem({ task, onDelete }) {
  return (
    <li className="task-item">
      <span>{task.text}</span>
      <button type="button" onClick={() => onDelete(task.id)}>
        Удалить
      </button>
    </li>
  )
}