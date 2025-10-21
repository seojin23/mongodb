import React from 'react'

export default function EditTopicForm() {
  return (
    <form className="flex flex-col gap-3">
      <input
        type="text"
        className="border border-slate-500 p-4"
        placeholder="Topic Title"
      />
      <textarea
        className="border border-slate-500 p-4 h-32"
        placeholder="Type Description"
      ></textarea>
      <button className="bg-green-800 text-white font-bold px-6 py-3 w-fit rounded-2xl">
        Update Topic
      </button>
    </form>
  )
}
