import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '@/admin/hooks/useProduct';
import { CustomFullScreanLoading } from '@/components/custom/CustomFullScreanLoading';
import { ProductForm } from './ui/ProductForm';
import type { Product } from '@/interfaces/product.interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, isLoading, isError, mutation } = useProduct(id || '')

  const handleSubmit = async (productLike: Partial<Product> & {files?: File[]}) => {
    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success('Producto actualizado correctamente',
          {
            position: 'top-right'
          });
        navigate(`/admin/products/${data.id}`)
      },
      onError: (error) => {
        toast.error('Error al actualizar el producto',
          {
            position: 'top-right'
          }
        );
        console.log(error);
      }
    })
  }

  const title = id === 'new' ? 'Nuevo producto' : 'Editar producto';
  const subtitle =
    id === 'new'
      ? 'Aquí puedes crear un nuevo producto.'
      : 'Aquí puedes editar el producto.';

  if (isError) return <Navigate to={'/admin/products'} />

  if (isLoading) return <CustomFullScreanLoading />

  if (!product) return <Navigate to={'/admin/products'} />

  return <ProductForm
    title={title}
    subtitle={subtitle}
    product={product}
    onSubmit={handleSubmit}
    isPending={mutation.isPending}
  />
};