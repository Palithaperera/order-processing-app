import { useEffect } from "react";

export function useSSE(
  connect: () => EventSource,
  onMessage: (data: unknown) => void
) {
  useEffect(() => {
    const es = connect();
    es.onmessage = (e) => {
      try {
        onMessage(JSON.parse(e.data));
      } catch {
      }
    };
    return () => es.close();
  }, [connect, onMessage]);
}
