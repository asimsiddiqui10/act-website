import { NextRequest, NextResponse } from "next/server";

// Google OAuth initiation
// To enable this, you need to:
// 1. Create a project in Google Cloud Console
// 2. Enable Google+ API
// 3. Create OAuth 2.0 credentials
// 4. Add to .env: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = `${request.nextUrl.origin}/api/auth/google/callback`;

  if (!clientId) {
    // If not configured, show a message to the user
    return NextResponse.redirect(
      new URL(
        "/login?error=" +
          encodeURIComponent(
            "Google OAuth is not configured. Please contact administrator."
          ),
        request.url
      )
    );
  }

  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams(
    {
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "openid email profile",
      access_type: "online",
      prompt: "select_account",
    }
  ).toString()}`;

  return NextResponse.redirect(googleAuthUrl);
}

