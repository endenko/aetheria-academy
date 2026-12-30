# Authentication & RBAC
- Flows: Email register, login, logout, password recovery token, optional Google OAuth hook, Guest mode.
- Roles: student, teacher, admin, guest.
- Security: Scrypt salted password hashes, signed HMAC session cookies, server-side RBAC checks on teacher/admin/classroom APIs, Supabase RLS policies in migrations.
