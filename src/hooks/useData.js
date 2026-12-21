// Ma'lumot yuklashni boshqaradigan qayta ishlatiladigan hook
import { useEffect, useState } from 'react';

export function useData(loader, initial = []) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true; // komponent o'chirilgandan keyin state yangilanmasligi uchun
    loader().then((d) => {
      if (alive) {
        setData(d);
        setLoading(false);
      }
    });
    return () => (alive = false);
  }, [loader]);

  return { data, loading };
}
