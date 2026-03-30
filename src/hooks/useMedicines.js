import { useEffect, useState } from "react";
import { fetchMedicines } from "../services/medicinesService";

const useMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchMedicines();
        setMedicines(data);
      } catch (err) {
        setError("Failed to load medicines");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  return { medicines, loading, error };
};

export default useMedicines;