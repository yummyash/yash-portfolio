import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json()
    
    // Here you would typically send an email
    // For now, just log and return success
    console.log('Contact form submission:', { name, email, subject, message })
    
    return NextResponse.json({ 
      success: true,
      message: 'Message received successfully!' 
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}