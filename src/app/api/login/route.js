import { NextResponse } from 'next/server';

// POST /api/login - Authenticate user
export async function POST(request) {
  try {
    const { email, password } = await request.json();
    
    // Secure comparison using environment variables
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@luxedecor.com';
    const adminPass = process.env.ADMIN_PASSWORD || 'securepassword123';

    if (email === adminEmail && password === adminPass) {
      return NextResponse.json({ 
        success: true, 
        user: { 
          name: 'Administrator', 
          email: adminEmail,
          role: 'admin',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        } 
      });
    }
    
    return NextResponse.json(
      { success: false, message: 'Invalid email or password.' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
