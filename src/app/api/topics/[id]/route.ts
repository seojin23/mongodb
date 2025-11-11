import connectMongoDB from '@/libs/mongodb'
import Topic from '@/models/topic'
import { NextRequest, NextResponse } from 'next/server'

interface ParamsPromise {
  params: Promise<{ id: string }>
}

export async function PUT(request: NextRequest, { params }: ParamsPromise) {
  try {
    const { id } = await params
    const { newTitle: title, newDescription: description } =
      await request.json()
    if (!title || !description) {
      return NextResponse.json(
        { message: 'Title and Description are both required.' },
        { status: 400 }
      )
    }
    await connectMongoDB()
    const updatedTopic = await Topic.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    )
    if (!updatedTopic) {
      return NextResponse.json({ message: 'Topic not found.' }, { status: 404 })
    }
    return NextResponse.json({ message: 'Topic updated.' }, { status: 200 })
  } catch (error) {
    console.error('error in PUT /api/topics/[id]', error)
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest, { params }: ParamsPromise) {
  try {
    const { id } = await params
    await connectMongoDB()
    const topic = await Topic.findOne({ _id: id })
    if (!topic) {
      return NextResponse.json({ message: 'Topic not found.' }, { status: 404 })
    }
    return NextResponse.json({ topic }, { status: 200 })
  } catch (error) {
    console.error('error in GET /api/topics/[id]', error)
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    )
  }
}
