import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

const MODE_LABELS: Record<string, string> = {
  savage: "SAVAGE ROAST",
  friendly: "FRIENDLY ROAST",
  senior: "SENIOR ENGINEER ROAST",
  founder: "STARTUP FOUNDER ROAST",
};

function getScoreColors(score: number): {
  ring: string;
  bg: string;
  text: string;
} {
  if (score >= 80) {
    return {
      ring: "#10b981",
      bg: "#ecfdf5",
      text: "#047857",
    };
  }
  if (score >= 55) {
    return {
      ring: "#cf8423",
      bg: "#fef0db",
      text: "#b97017",
    };
  }
  return {
    ring: "#e11d48",
    bg: "#fff1f2",
    text: "#be123c",
  };
}

function isSafeGithubAvatar(url: string | null): url is string {
  if (!url) return false;
  return url.startsWith("https://avatars.githubusercontent.com/");
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const rawUsername = (searchParams.get("username") ?? "developer")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .slice(0, 39);
  const username = rawUsername || "developer";

  const parsedScore = Number(searchParams.get("score") ?? "68");
  const score = Number.isFinite(parsedScore)
    ? Math.max(0, Math.min(100, Math.round(parsedScore)))
    : 68;

  const headline = (
    searchParams.get("headline") ??
    `@${username} has 47 unfinished repos and zero regrets.`
  ).slice(0, 120);

  const personality = (
    searchParams.get("personality") ?? "Midnight Prototype Architect"
  ).slice(0, 48);

  const modeKey = (searchParams.get("mode") ?? "savage").toLowerCase();
  const modeLabel = MODE_LABELS[modeKey] ?? "AI GITHUB ROAST";

  const avatarParam = searchParams.get("avatar");
  const avatarUrl = isSafeGithubAvatar(avatarParam) ? avatarParam : null;
  const scoreStyle = getScoreColors(score);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #fcf9f2 0%, #fef0db 100%)",
          color: "#1f2937",
          padding: "52px 58px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Ambient Saffron Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "7px",
            background:
              "linear-gradient(90deg, #cf8423 0%, #e07b39 50%, #b97017 100%)",
            display: "flex",
          }}
        />

        {/* Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#cf8423",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              🔥
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "30px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#1f2937",
                }}
              >
                GitRoast
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#6b7280",
                  letterSpacing: "0.08em",
                }}
              >
                AI GITHUB PROFILE ROAST
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(207, 132, 35, 0.35)",
              background: "#ffffff",
              color: "#b97017",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            {modeLabel}
          </div>
        </div>

        {/* Main White Editorial Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
            background: "#ffffff",
            border: "1px solid rgba(207, 132, 35, 0.32)",
            borderRadius: "28px",
            padding: "40px 44px",
            boxShadow: "0 20px 50px -20px rgba(185, 112, 23, 0.22)",
          }}
        >
          {/* Left: User & Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "22px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={username}
                  width={72}
                  height={72}
                  style={{
                    borderRadius: "18px",
                    border: "2px solid rgba(207, 132, 35, 0.4)",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "18px",
                    background: "#fef0db",
                    border: "2px solid rgba(207, 132, 35, 0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "30px",
                    fontWeight: 800,
                    color: "#b97017",
                  }}
                >
                  {username.slice(0, 1).toUpperCase()}
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span
                  style={{
                    fontSize: "30px",
                    fontWeight: 800,
                    color: "#1f2937",
                  }}
                >
                  @{username}
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#b97017",
                  }}
                >
                  Archetype: {personality}
                </span>
              </div>
            </div>

            <div
              style={{
                fontSize: "34px",
                fontWeight: 800,
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
                color: "#1f2937",
                display: "flex",
              }}
            >
              “{headline}”
            </div>
          </div>

          {/* Right: Roast Score Badge */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "220px",
              height: "220px",
              borderRadius: "28px",
              border: `2px solid ${scoreStyle.ring}`,
              background: scoreStyle.bg,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#4b5563",
                marginBottom: "6px",
              }}
            >
              ROAST SCORE
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
              <span
                style={{
                  fontSize: "82px",
                  fontWeight: 900,
                  lineHeight: 1,
                  color: scoreStyle.text,
                }}
              >
                {score}
              </span>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#6b7280",
                }}
              >
                /100
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          <span style={{ display: "flex" }}>
            Analyze your repos, READMEs &amp; commit habits with AI
          </span>
          <span
            style={{
              display: "flex",
              color: "#b97017",
              fontWeight: 700,
            }}
          >
            gitroast.app/u/{username}
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
