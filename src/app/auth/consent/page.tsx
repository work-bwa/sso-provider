"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function ConsentPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [clientInfo, setClientInfo] = useState<{ name?: string }>({});
  const [scopes, setScopes] = useState<string[]>([]);

  const consentCode = searchParams.get("consent_code");
  const scope = searchParams.get("scope");

  useEffect(() => {
    // Parse scopes dari URL parameter
    if (scope) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScopes(scope.split(" "));
    }

    // Di production, kamu bisa fetch client info dari database berdasarkan client_id
    // Untuk sekarang kita hardcode dummy data
    setClientInfo({ name: "Dashboard BuildWithAngga" });
  }, [scope]);

  const handleConsent = async (accept: boolean) => {
    setLoading(true);
    try {
      // Submit consent menggunakan client method
      const result = await authClient.oauth2.consent({
        accept,
        consent_code: consentCode || undefined,
      });

      if (result.error) {
        console.error("Consent error:", result.error);
      }
      // Better Auth akan handle redirect otomatis setelah consent
    } catch (error) {
      console.error("Error during consent:", error);
      setLoading(false);
    }
  };

  const getScopeDescription = (scope: string): string => {
    const descriptions: Record<string, string> = {
      openid: "Identitas unik kamu untuk membedakan kamu dari user lain",
      profile: "Profil kamu seperti nama, foto, dan informasi dasar lainnya",
      email: "Alamat email kamu untuk komunikasi dan verifikasi",
      offline_access:
        "Akses lanjutan untuk refresh token tanpa perlu login ulang",
    };
    return descriptions[scope] || scope;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Izin Akses Diperlukan
          </h1>
          <p className="text-gray-600">
            Aplikasi <span className="font-semibold">{clientInfo.name}</span>{" "}
            meminta akses ke data kamu
          </p>
        </div>

        <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-700 mb-4">
            Aplikasi ini meminta akses ke informasi berikut:
          </p>
          <ul className="space-y-3">
            {scopes.map((scope) => (
              <li
                key={scope}
                className="flex items-start text-sm text-gray-600"
              >
                <span className="w-5 h-5 mr-3 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                <span>{getScopeDescription(scope)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Catatan:</span> Kami tidak akan
            pernah meminta password kamu atau mengakses informasi sensitif
            lainnya tanpa persetujuan eksplisit dari kamu.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => handleConsent(false)}
            disabled={loading}
            className="flex-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-800 font-semibold py-2 px-4 rounded-lg transtion duration-200"
          >
            Tolak
          </button>
          <button
            onClick={() => handleConsent(true)}
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transtion duration-200"
          >
            {loading ? "Memproses..." : "Setuju"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Dengan mengklik &quot;Setuju&quot;, kamu menyetujui untuk berbagi
            data kamu dengan aplikasi ini sesuai dengan scope yang diminta.
          </p>
        </div>
      </div>
    </div>
  );
}
