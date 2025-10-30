import { db } from "@/db";
import { oauthApplication } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST() {
  // Security check
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Endpoint ini hanya untuk development" },
      { status: 403 }
    );
  }

  try {
    console.log("🚀 Memulai proses registrasi website client...\n");

    // Generate credentials untuk Website A
    console.log("📋 Mendaftarkan Dashboard BuildWithAngga...");
    const clientIdA =
      "dashboard-buildwithangga-" + crypto.randomUUID().substring(0, 12);
    const clientSecretA =
      "sk_live_dashboard_" +
      crypto.randomUUID().replace(/-/g, "").substring(0, 24);

    await db.insert(oauthApplication).values({
      id: crypto.randomUUID(),
      clientId: clientIdA,
      clientSecret: clientSecretA,
      name: "Dashboard BuildWithAngga",
      redirectURLs:
        "http://localhost:3001/api/auth/callback/pusat-identitas-bwa",
      type: "web",
      disabled: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✓ Berhasil terdaftar!");
    console.log("  Client ID:", clientIdA);
    console.log("  Client Secret:", clientSecretA);
    console.log("");

    // Generate credentials untuk Website B
    console.log("📋 Mendaftarkan Academy Platform BuildWithAngga...");
    const clientIdB =
      "academy-buildwithangga-" + crypto.randomUUID().substring(0, 12);
    const clientSecretB =
      "sk_live_academy_" +
      crypto.randomUUID().replace(/-/g, "").substring(0, 24);

    await db.insert(oauthApplication).values({
      id: crypto.randomUUID(),
      clientId: clientIdB,
      clientSecret: clientSecretB,
      name: "Academy Platform BuildWithAngga",
      redirectURLs:
        "http://localhost:3002/api/auth/callback/pusat-identitas-bwa",
      type: "web",
      disabled: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✓ Berhasil terdaftar!");
    console.log("  Client ID:", clientIdB);
    console.log("  Client Secret:", clientSecretB);
    console.log("");

    console.log("✅ Semua website client berhasil terdaftar!\n");

    const credentials = {
      websiteA: {
        name: "Dashboard BuildWithAngga",
        client_id: clientIdA,
        client_secret: clientSecretA,
        redirect_uri: "http://localhost:3001/api/auth/callback",
        issuer: "http://localhost:3000",
      },
      websiteB: {
        name: "Academy Platform BuildWithAngga",
        client_id: clientIdB,
        client_secret: clientSecretB,
        redirect_uri: "http://localhost:3002/api/auth/callback",
        issuer: "http://localhost:3000",
      },
    };

    return NextResponse.json({
      success: true,
      message: "Semua website client berhasil terdaftar",
      credentials,
    });
  } catch (error) {
    console.error("Error registering clients:", error);
    return NextResponse.json(
      {
        error: "Gagal register website client",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
