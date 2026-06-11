import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, inquiryType, message } = body

    if (!name || !email || !inquiryType || !message) {
      return NextResponse.json(
        { error: 'جميع الحقول مطلوبة' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'صيغة البريد الإلكتروني غير صالحة' },
        { status: 400 }
      )
    }

    // In a production app, you would send an email or save to database here
    // For now, we'll just return success
    console.log('Contact form submission:', { name, email, inquiryType, message })

    return NextResponse.json(
      { success: true, message: 'تم استلام رسالتك بنجاح' },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { error: 'حدث خطأ في الخادم' },
      { status: 500 }
    )
  }
}
