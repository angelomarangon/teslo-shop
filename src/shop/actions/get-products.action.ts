import { tesloApi } from "@/api/tesloApi"
import type { ProductsResponse } from "@/interfaces/products.response";

const BASE_URL = import.meta.env.VITE_API_URL

interface Options {
    limit?: number | string;
    offset?: number | string;
    sizes?: string;
    gender?: string;
    minPrice?: number;
    maxPrice?: number;
    query?: string;
}

export const getProducts = async (options: Options): Promise<ProductsResponse> => {
    const { limit, offset, sizes, gender, minPrice, maxPrice, query } = options

    const { data } = await tesloApi.get<ProductsResponse>('/products', {
        params: {
            limit,
            offset,
            sizes,
            gender,
            minPrice,
            maxPrice,
            q: query
        }
    });

    const productsWithImgURLs = data.products.map(product => ({
        ...product,
        images: product.images.map(img => `${BASE_URL}/files/product/${img}`)
    }))

    console.log({ data })

    return {
        ...data,
        products: productsWithImgURLs
    }
}