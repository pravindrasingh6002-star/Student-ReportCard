import StudentRow from './StudentRow'

function StudentTable({ students, onUpdateScore, onDelete }) {
  if (students.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-10">
        No students yet. Add one below.
      </p>
    )
  }

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-blue-200">
          {['Name', 'Score', 'Status', 'Action'].map((h) => (
            <th
              key={h}
              className="text-left text-xs font-semibold text-blue-400 uppercase tracking-wider py-2 px-4"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <StudentRow
            key={s.id}
            student={s}
            onUpdateScore={onUpdateScore}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  )
}

export default StudentTable