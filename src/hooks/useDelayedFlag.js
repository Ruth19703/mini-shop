import { useEffect, useState } from "react";

function useDelayedFlag(value, delay = 350) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!value) {
      setShow(false);
      return;
    }

    const timeout = setTimeout(() => {
      setShow(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return show;
}

export default useDelayedFlag;