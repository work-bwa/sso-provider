/* eslint-disable @next/next/no-img-element */
// app/page.tsx (Auth Server - localhost:3000)
"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-2">
            Auth Server (localhost:3000)
          </h1>
          <p className="text-gray-600 mb-6">OIDC Provider / SSO Server</p>

          {session ? (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  Selamat datang, {session.user.name}!
                </h2>
                <div className="bg-gray-50 rounded p-4 space-y-2">
                  <p>
                    <strong>Email:</strong> {session.user.email}
                  </p>
                  <p>
                    <strong>ID:</strong> {session.user.id}
                  </p>
                  {session.user.image && (
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="w-16 h-16 rounded-full mt-2"
                    />
                  )}
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700"
              >
                Logout
              </button>

              <div className="mt-8 p-4 bg-green-50 rounded">
                <h3 className="font-semibold text-green-800 mb-2">
                  ✅ SSO Active
                </h3>
                <p className="text-sm text-green-700">
                  Session Anda aktif di Auth Server. Semua aplikasi yang
                  menggunakan SSO akan otomatis mengenali Anda.
                </p>
                <div className="mt-3">
                  <a
                    href="http://localhost:3001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-800 underline hover:text-green-900"
                  >
                    → Buka Client App (localhost:3001)
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="mb-6 text-gray-600">
                Anda belum login. Silakan login untuk mengakses Auth Server.
              </p>

              <button
                onClick={() => router.push("/auth/sign-in")}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
              >
                Login
              </button>

              <div className="mt-6 p-4 bg-blue-50 rounded">
                <p className="text-sm text-blue-800">
                  <strong>ℹ️ Info:</strong> Ini adalah Auth Server yang
                  berfungsi sebagai OIDC Provider. Setelah login di sini, Anda
                  akan otomatis login di semua aplikasi client.
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            <h3 className="font-semibold mb-3">OIDC Endpoints:</h3>
            <div className="space-y-2 text-sm font-mono bg-gray-50 p-4 rounded">
              <div>
                <strong>Discovery:</strong>{" "}
                <a
                  href="/api/auth/.well-known/openid-configuration"
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  /.well-known/openid-configuration
                </a>
              </div>
              <div>
                <strong>Authorization:</strong> /api/auth/oauth2/authorize
              </div>
              <div>
                <strong>Token:</strong> /api/auth/oauth2/token
              </div>
              <div>
                <strong>UserInfo:</strong> /api/auth/oauth2/userinfo
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
