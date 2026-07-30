import { NextResponse } from 'next/server';


const MOCK_API_URL = process.env.MOCK_API_URL || "https://senin-api-linkin.com";
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "gizli_sifre_yonetimi";

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const isAdmin = authHeader === ADMIN_PASS;

  try {
    const res = await fetch(MOCK_API_URL);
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
    return NextResponse.json({ error: 'Veritabanına bağlanılamadı' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const safeData = {
      name: body.name,
      comment: body.comment,
      rating: body.rating,
      isApproved: false 
    };

    const res = await fetch(MOCK_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(safeData)
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Yorum eklenemedi' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== ADMIN_PASS) {
    return NextResponse.json({ error: 'Yetkisiz erişim!' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const res = await fetch(`${MOCK_API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isApproved: true })
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Güncellenemedi' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== ADMIN_PASS) {
    return NextResponse.json({ error: 'Yetkisiz erişim!' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const res = await fetch(`${MOCK_API_URL}/${id}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Silinemedi' }, { status: 500 });
  }
}