function StudentRow({ student, onUpdateScore, onDelete }) {
  const status = student.score >= 40 ? 'Passed' : 'Failed'

  return (
    <tr className="border-b border-Dark bg-blue-500-100 hover:bg-gray-50">
      <td className="py-3 px-4 text-sm text-gray-700">{student.name}</td>
      <td className="py-3 px-4 text-sm text-gray-700">{student.score}</td>
      <td className="py-3 px-4 text-sm text-gray-700">{status}</td>
      <td className="py-3 px-4 text-sm text-gray-700 space-x-2">
        <button
          onClick={() => onUpdateScore(student.id, student.score + 1)}
          className="text-green-600 hover:underline"
        >
          +
        </button>
        <button
          onClick={() => onUpdateScore(student.id, student.score - 1)}
          className="text-orange-600 hover:underline"
        >
          -
        </button>
        <button
          onClick={() => onDelete(student.id)}
          className="text-red-600 hover:underline"
        >
          Remove
        </button>
      </td>
    </tr>
  )
}

export default StudentRow
