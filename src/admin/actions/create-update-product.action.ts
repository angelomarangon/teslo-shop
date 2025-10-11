import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";


export const createUpdateProductAction = async (productLike: Partial<Product> & { files?: File[] }): Promise<Product> => {

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, user, images = [], files = [], ...rest } = productLike

    const isCreating = id === 'new';

    rest.stock = Number(rest.stock || 0)
    rest.price = Number(rest.price || 0)

    if(files.length > 0) {
        const newImages = await uploadFiles(files);
        images.push(...newImages)
    }

    if(images) {
        images.map(image => {
            if (image.includes('http')) return image

            return `${import.meta.env.VITE_API_URL}/files/product/${image}`
        })
    }

    const { data } = await tesloApi<Product>({
        url: isCreating ? '/products' : `/products/${id}`,
        method: isCreating ? 'POST' : 'PATCH',
        data: {
            ...rest,
            images:images
        }
    })

    return {
        ...data,
        images
    }

}

export interface FileUploadResponse {
    fileName:string;
    secureUrl:string;
}

const uploadFiles = async(files:File[]) => {

    const uploadPromise = files.map(async file => {
        
        const formData = new FormData()
        formData.append('file', file)

        const {data} = await tesloApi<FileUploadResponse>({
            url:'/files/product',
            method:'POST',
            data:formData
        })

        return data.fileName
    })

    const uploadedFileNames = await Promise.all(uploadPromise)

    return uploadedFileNames
} 