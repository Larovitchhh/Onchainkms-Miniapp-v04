import { useEffect, useState } from "react";
import sdk from "@farcaster/miniapp-sdk";

export function useMiniAppContext() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function init() {
      try {
        console.log("[miniapp] sdk:", sdk);
        console.log("[miniapp] sdk.context:", sdk.context);

        const context = await sdk.context;
        console.log("[miniapp] context resolved:", context);

        setUser(context?.user || null);
      } catch (e) {
        console.error("[miniapp] error:", e);
        setError(e);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  return { loading, user, error };
}
