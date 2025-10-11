import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProductAction } from '../actions/delete-produc.action';


export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    const mutationDelete = useMutation({
        mutationFn: deleteProductAction,  // Acción para eliminar el producto
        onSuccess: (id: string) => {
            // Invalidamos las queries relacionadas para actualizar la UI
            queryClient.invalidateQueries({ queryKey: ['products'] });
            queryClient.removeQueries({ queryKey: ['product', { id }] });
        },
        onError: (error) => {
            console.error('Error deleting product:', error);
        },
    });

    return {
        mutationDelete
    };
};