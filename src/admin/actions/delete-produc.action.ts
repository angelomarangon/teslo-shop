import { tesloApi } from "@/api/tesloApi";

export const deleteProductAction = async(id:string): Promise<string> => {
    if(!id) throw new Error('Id is required');

    await tesloApi.delete(`/products/${id}`)

    return 'El articulo fue eliminado correctamemte'
}