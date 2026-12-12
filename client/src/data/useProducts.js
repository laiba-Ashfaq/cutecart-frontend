import { useEffect, useState } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/v1/products/search')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(({ data }) =>
        setProducts(
          data.map((p) => ({
            ...p,
            image: p.imageUrl,
            price: Number(p.price),
            category: p.category.name,
          })),
        ),
      )
      .catch(() => setError('Could not load products.'))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map((p) => p.category))].map((name) => ({
    id: name,
    name,
  }));

  return { products, categories, loading, error };
}
