import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../actions/get-products.action"
import { useParams, useSearchParams } from "react-router"


export const useProducts = () => {
  const [searchParams] = useSearchParams();
  const { gender } = useParams();

  const limit = searchParams.get('limit') || 9;
  const page = searchParams.get('page') || 1;
  const sizes = searchParams.get('sizes') || undefined;

  const offset = (Number(page) - 1) * Number(limit); // ej pagina 1 (1 - 1) = 0 // 0 * 9 = 0 // por lo tanto no saltea ningun elemento

  const price = searchParams.get('price');
  let maxPrice = undefined;
  let minPrice = undefined;

  switch (price) {
    case 'any':
      break;
    case '0-50':
      maxPrice = 50;
      minPrice = 0;
      break;
    case '50-100':
      maxPrice = 100;
      minPrice = 50;
      break;
    case '100-200':
      maxPrice = 200;
      minPrice = 100;
      break;
    case '200+':
      maxPrice = 200;
      minPrice = 100;
      break;
  }

  const query = searchParams.get('query') || undefined;

  return useQuery({
    queryKey: ['products', { limit, offset, sizes, gender, minPrice, maxPrice, q: query }],
    queryFn: () => getProducts(
      {
        limit: (+limit),
        offset: isNaN(offset) ? 0 : offset,
        gender,
        sizes,
        minPrice,
        maxPrice,
        query
      }),
    staleTime: 1000 * 60 * 5

  })
}

