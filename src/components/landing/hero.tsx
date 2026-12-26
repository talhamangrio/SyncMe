import { MagneticLink } from "./magnetic-link";
import { ArrowRight, GraduationCap, Play } from "lucide-react";
import { GoogleMark } from "./google-mark";

export function Hero({
  signedIn = false,
  authBanner,
}: {
  signedIn?: boolean;
  authBanner?: string | null;
}) {
  return (
    <section className="campus">
      <div aria-hidden="true" className="panorama hidden">
        <i />
      </div>
      <div aria-hidden="true" className="blossoms">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="sky">
        {authBanner && (
          <p
            role="alert"
            className="mx-auto mb-5 max-w-xl rounded-xl bg-white p-4 text-sm text-status-high"
          >
            {authBanner}
          </p>
        )}
        <div className="school">
          <GraduationCap size={19} /> Built for University of Debrecen students
        </div>
        <h1>
          <span>Your student life,</span>
          <br />
          <em>in sync.</em>
          <svg className="spark" viewBox="0 0 74 75" aria-hidden="true">
            <path
              fill="#fff6da"
              stroke="currentColor"
              strokeWidth="2"
              d="M37 1Q36 28 15 31Q35 33 37 61Q41 34 60 31Q40 28 37 1ZM11 46Q10 57 1 59Q10 60 11 72Q13 60 22 59Q13 57 11 46Z"
            />
          </svg>
          <svg
            className="flight"
            viewBox="0 0 206 118"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              strokeDasharray="5 6"
              d="M3 96C87 150 126 43 72 65C38 79 92 131 150 53"
            />
            <g className="paper">
              <path fill="#fffaf5" d="M125 34L201 5L175 69L154 49Z" />
              <path fill="#baa2ea" d="M154 49L201 5L162 57L151 68Z" />
              <path d="M151 68L167 61" />
            </g>
          </svg>
        </h1>
        <p className="intro">
          SyncMe turns your Gmail and Moodle updates into one clear schedule for
          exams, assignments and appointments.
        </p>
        <div className="actions">
          <MagneticLink
            className="join"
            href={signedIn ? "/dashboard" : "/api/auth/google"}
          >
            {signedIn ? (
              <>
                Open dashboard <ArrowRight size={18} />
              </>
            ) : (
              <>
                <GoogleMark className="size-6 rounded-full bg-white p-1" />{" "}
                Continue with Google
              </>
            )}
          </MagneticLink>
          <MagneticLink href="/api/demo/enter">
            <Play size={16} fill="currentColor" /> Try live demo
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
