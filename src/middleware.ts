import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value
                },
                set(name: string, value: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                },
                remove(name: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                },
            },
        }
    )

    const { data: { user } } = await supabase.auth.getUser()

    const pathname = request.nextUrl.pathname;

    // Protect Dashboard Routes
    if (pathname.startsWith('/dashboard')) {
        if (!user) {
            return NextResponse.redirect(new URL('/auth?mode=LOGIN', request.url))
        }

        // We'll manage roles via user metadata in Supabase
        const role = user.user_metadata?.role || 'CUSTOMER';

        if (pathname.startsWith('/dashboard/admin') && role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', request.url))
        }

        if (pathname.startsWith('/dashboard/vendor') && role !== 'VENDOR' && role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', request.url))
        }

        // Root dashboard redirector
        if (pathname === '/dashboard') {
            switch (role) {
                case 'ADMIN': return NextResponse.redirect(new URL('/dashboard/admin', request.url));
                case 'VENDOR': return NextResponse.redirect(new URL('/dashboard/vendor', request.url));
                default: return NextResponse.redirect(new URL('/dashboard/customer', request.url));
            }
        }
    }

    // Protect Checkout Route
    if (pathname.startsWith('/checkout') && !user) {
        // Logic handled via client component guard mostly, but basic protection here
        return NextResponse.redirect(new URL('/auth?mode=LOGIN', request.url))
    }

    return response
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
