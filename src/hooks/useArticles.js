import { useEffect, useState } from "react";
import { sanityClient } from "../lib/sanity";
import { articlesQuery } from "../lib/queries";

export const useArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchArticles = async () => {
      try {
        const data = await sanityClient.fetch(articlesQuery);

        if (!cancelled) {
          setArticles(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchArticles();

    return () => {
      cancelled = true;
    };
  }, []);

  return { articles, loading, error };
};