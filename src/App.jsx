import { useState } from 'react'
import Header from './components/header.jsx'
import StudentTable from './components/StudentTable.jsx'
import AddStudentForm from './components/AddStudentForm.jsx'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Priya Mehta', score: 82 },
    { id: 2, name: 'Rahul Verma', score: 35 },
    { id: 3, name: 'Sneha Kapoor', score: 67 },
  ])

  const addStudent = (s) => setStudents((prev) => [...prev, s])

  const updateScore = (id, score) =>
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score } : s))
    )

  const deleteStudent = (id) =>
    setStudents((prev) => prev.filter((s) => s.id !== id))

  const total = students.length
  const passed = students.filter((s) => s.score >= 40).length
  const avg = total
    ? Math.round(students.reduce((a, s) => a + s.score, 0) / total)
    : 0

  return (
    <div className="max-w-3xl mx-auto p-5">
      <Header />

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="bg-gray-100 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">Total Students</p>
          <p className="text-2xl font-semibold text-gray-800">{total}</p>
        </div>
        <div className="bg-gray-100 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">Passed</p>
          <p className="text-2xl font-semibold text-green-700">{passed}</p>
        </div>
        <div className="bg-gray-100 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">Failed</p>
          <p className="text-2xl font-semibold text-red-600">{total - passed}</p>
        </div>
        <div className="bg-gray-100 rounded-lg p-4">
          <p className="text-xs text-gray-500 mb-1">Class Avg</p>
          <p className="text-2xl font-semibold text-indigo-700">{avg}%</p>
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4 overflow-x-auto">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Student Scoreboard
        </h2>
        <StudentTable
          students={students}
          onUpdateScore={updateScore}
          onDelete={deleteStudent}
        />
      </div>

      {/* Add Student Form */}
      <AddStudentForm onAdd={addStudent} />
    </div>
  )
}

export default App