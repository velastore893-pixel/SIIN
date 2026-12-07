import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'لم يتم اختيار أي ملف' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // تنظيف اسم الملف وإنشاء اسم فريد
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${Date.now()}-${cleanFileName}`;
    const uploadDir = path.join(process.cwd(), 'public/uploads');

    // التأكد من وجود مجلد public/uploads
    await mkdir(uploadDir, { recursive: true });

    // كتابة الملف فـ public/uploads
    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    // إرجاع الرابط المحلي مباشرة
    const fileUrl = `/uploads/${filename}`;
    return NextResponse.json({ url: fileUrl });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'فشل رفع الملف على السيرفر' }, { status: 500 });
  }
}
