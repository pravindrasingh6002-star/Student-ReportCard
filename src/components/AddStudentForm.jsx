import { useState } from 'react'

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')

  function handleSubmit() {
    if (!name.trim() || score === '') return
    onAdd({
      id: Date.now(),
      name: name.trim(),
      score: Math.max(0, Math.min(100, Number(score))),
    })
    setName('')
    setScore('')
  }

  return (
    <div className="bg-light bg-green-600border border-gray-200 rounded-xl p-5">
      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Add New Student
      </h2>
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1 flex-1 min-w-36">
          <label className="text-xs font-medium text-gray-500">Student Name</label>
          <input
            type="text"
            placeholder="e.g. Arjun Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex flex-col gap-1 w-32">
          <label className="text-xs font-medium text-gray-500">Score (0–100)</label>
          <input
            type="number"
            placeholder="0–100"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-indigo-950 text-indigo-100 text-sm px-5 py-2 rounded-lg hover:bg-indigo-800 transition-colors whitespace-nowrap"
        >
          + Add Student
        </button>
      </div>
    </div>
  )
}

export default AddStudentForm