import React from 'react'
import TopicsList from '@/components/TopicsList'

export default function Homepage() {
  return (
    <div>
      <h1 className="text-3xl">WebDev Topics</h1>
      <p className="mb-4 ">MongoDB CRUD examples</p>
      <TopicsList />
    </div>
  )
}
