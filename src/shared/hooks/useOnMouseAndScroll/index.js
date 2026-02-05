import { useState, useEffect, useCallback } from "react";

const useOnMouseAndScroll = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  const load = useCallback(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) return;

    const handleEvent = () => {
      if (!isLoaded) {
        load();
      }
    };

    window.addEventListener("mousemove", handleEvent, { passive: true });
    window.addEventListener("scroll", handleEvent, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleEvent);
      window.removeEventListener("scroll", handleEvent);
    };
  }, [isLoaded, load]);

  return { isLoaded };
};

export default useOnMouseAndScroll;
