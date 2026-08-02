export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const MOCK_API_URL = process.env.MOCK_API_URL;
  const ADMIN_PASS = process.env.ADMIN_PASSWORD;

  if (!MOCK_API_URL) {
    return NextResponse.json({ error: "API URL Vercel'den gelmedi" }, { status: 500 });
  }

  const isAdmin = authHeader === ADMIN_PASS;

  try {
    const res = await fetch(MOCK_API_URL, { 
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (!res.ok) throw new Error("MockAPI baglanti sorunu");

    const data = await res.json();

    if (Array.isArray(data)) {
      if (isAdmin) {
        return NextResponse.json(data);
      } else {
        return NextResponse.json(data.filter((item: any) => item.isApproved === true));
      }
    }
    
    return NextResponse.json([]);
  } catch (error) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  try {
    const res = await fetch(`${process.env.MOCK_API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isApproved: true })
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Guncelleme hatasi' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  try {
    const res = await fetch(`${process.env.MOCK_API_URL}/${id}`, {
      method: 'DELETE',
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Silme hatasi' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Yorumun Vercel üzerinden MockAPI'ye fırlatılması
    const res = await fetch(process.env.MOCK_API_URL as string, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Güvenlik: Kullanıcı ne gönderirse göndersin, sisteme "onaysız" (false) olarak düşer
      body: JSON.stringify({ ...body, isApproved: false }),
    });

    if (!res.ok) throw new Error("MockAPI'ye kaydedilemedi");

    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Sunucu hatası, yorum gönderilemedi" }, { status: 500 });
  }
}