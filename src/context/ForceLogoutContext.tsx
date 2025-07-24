import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";

import cookie from "@/lib/cookie"; // assumes this has subdomain, token, expiresAt helpers
import moment from "moment";
import { getBaseDomainFromHost } from "@/lib/utils/getBaseDomainFromHost";

const { subdomain } = cookie;

type ForceLogoutContextType = {
  showModal: boolean;
  setShowModal: (val: boolean) => void;
  countdown: number;
  stayLoggedIn: () => Promise<void>;
  logout: () => void;
};

const ForceLogoutContext = createContext<ForceLogoutContextType | undefined>(
  undefined
);

export const ForceLogoutProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // Time intervals (in seconds) to poll for session updates
  const POLL_INTERVALS = [5, 10, 20, 30, 65, 80, 120, 160, 200, 240];

  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [cookies, setCookie, removeCookie] = useCookies([
    "jwt-token",
    "expires_at",
    "token",
    "is_session_expired",
  ]);
  const router = useRouter();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const tokenCookie = cookies.token;

  // Logout user: clear cookies, local storage, and redirect
  const logout = useCallback(() => {
    const hostname = window.location.hostname;

    const baseDomain = getBaseDomainFromHost(hostname);
    try {
      removeCookie("jwt-token", {
        path: "/",
        sameSite: "lax",
        domain: baseDomain,
      });
      removeCookie("token", {
        path: "/",
        sameSite: "lax",
        domain: baseDomain,
      });
      removeCookie("expires_at", {
        path: "/",
        sameSite: "lax",
        domain: baseDomain,
      });
      setCookie("is_session_expired", "1", {
        path: "/",
        sameSite: "lax",
        domain: baseDomain,
      });

      localStorage.clear();
      router.push(`https://${subdomain}.${process.env.NEXT_PUBLIC_LOGOUT_URL}`);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }, [removeCookie, router]);

  // Update token and expiration cookies
  const updateTokenCookies = (token: string, newExpiresAt: string) => {
    const hostname = window.location.hostname;

    const baseDomain = getBaseDomainFromHost(hostname);
    const updatedToken = {
      ...tokenCookie,
      "X-User-Token": token,
    };

    setCookie("token", updatedToken, {
      path: "/",
      sameSite: "lax",
      domain: baseDomain,
    });

    setCookie("expires_at", newExpiresAt, {
      path: "/",
      sameSite: "lax",
      domain: baseDomain,
    });

    const expirationMoment = moment(newExpiresAt);
    if (expirationMoment.isValid()) {
      const remainingSeconds = expirationMoment.diff(moment(), "seconds");

      if (remainingSeconds <= 60 && remainingSeconds > 0) {
        setShowModal(true);
        setCountdown(remainingSeconds);
      } else {
        setShowModal(false);
      }
    }
  };

  // Poll user info and refresh token if available
  const pollUserInfo = useCallback(async () => {
    const customHeaders = {
      ...(tokenCookie?.["X-User-Email"] && {
        "X-User-Email": tokenCookie["X-User-Email"],
      }),
      ...(tokenCookie?.["X-User-Token"] && {
        "X-User-Token": tokenCookie["X-User-Token"],
      }),
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_VIA_TRM_URL}/api/authentication_tokens/poll_user_info`,
        {
          method: "GET",
          headers: customHeaders,
        }
      );
      const data = await res.json();

      if (data?.token?.token) {
        updateTokenCookies(data.token.token, data.token.expires_at);
      }
    } catch (err) {
      console.error("Polling error:", err);
    }
  }, [tokenCookie, updateTokenCookies]);

  // Check session every second: poll or show modal
  const checkSession = useCallback(() => {
    const expiration = cookies.expires_at;
    if (!expiration) return;

    const expirationMoment = moment(expiration);
    if (!expirationMoment.isValid()) return;

    const now = moment();
    const diffSeconds = expirationMoment.diff(now, "seconds");

    // Refresh token if time is in polling intervals
    if (POLL_INTERVALS.includes(diffSeconds)) {
      pollUserInfo();
    }

    // If session is about to expire within 60 seconds
    if (diffSeconds > 0 && diffSeconds <= 60) {
      setShowModal(true);
      setCountdown(diffSeconds);
    }

    // Auto logout if time has expired
    if (diffSeconds <= 0) {
      logout();
    }
  }, [cookies.expires_at, pollUserInfo, logout, POLL_INTERVALS]);

  // Start global 1-second interval to monitor session
  useEffect(() => {
    intervalRef.current = setInterval(checkSession, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [checkSession]);

  // When modal is open, count down every second
  useEffect(() => {
    if (!showModal || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          logout();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showModal, countdown, logout]);

  // Stay logged in: refresh token via PATCH or fallback to poll
  const stayLoggedIn = useCallback(async () => {
    const customHeaders = {
      ...(tokenCookie?.["X-User-Email"] && {
        "X-User-Email": tokenCookie["X-User-Email"],
      }),
      ...(tokenCookie?.["X-User-Token"] && {
        "X-User-Token": tokenCookie["X-User-Token"],
      }),
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_VIA_TRM_URL}/api/authentication_tokens/refresh_token`,
        {
          method: "PATCH",
          headers: customHeaders,
        }
      );

      const data = await res.json();

      if (data?.token?.token) {
        updateTokenCookies(data.token.token, data.token.expires_at);
      }
    } catch (err) {
      console.error("Refresh error:", err);
    }
  }, [tokenCookie, updateTokenCookies]);

  return (
    <ForceLogoutContext.Provider
      value={{ showModal, setShowModal, countdown, stayLoggedIn, logout }}
    >
      {children}
    </ForceLogoutContext.Provider>
  );
};

export const useForceLogout = (): ForceLogoutContextType => {
  const context = useContext(ForceLogoutContext);
  if (context === undefined) {
    throw new Error("useForceLogout must be used within ForceLogoutProvider");
  }
  return context;
};
