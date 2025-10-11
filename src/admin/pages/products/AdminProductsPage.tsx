import { AdminTitle } from "@/admin/components/AdminTitle"
import { useDeleteProduct } from "@/admin/hooks/useDeleteProduct"
import { CustomFullScreanLoading } from "@/components/custom/CustomFullScreanLoading"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { Button } from "@/components/ui/button"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { currencyFormater } from "@/lib/utils"
import { useProducts } from "@/shop/hooks/useProducts"
import { PencilIcon, PlusIcon, TrashIcon } from "lucide-react"
import { Link } from "react-router"
import { toast } from "sonner"
import { useState } from "react"


export const AdminProductsPage = () => {

    const { data, isLoading } = useProducts()
    const { mutationDelete } = useDeleteProduct()

    const [showModal, setShowModal] = useState(false);
    const [productToDelete, setProductToDelete] = useState<string | null>(null);

    const handleDelete = async () => {
        if (productToDelete) {
            // Realizar la eliminación del producto aquí
            await mutationDelete.mutateAsync(productToDelete, {
                onSuccess: () => {
                    toast.success('Producto eliminado correctamente', { position: 'top-right' })
                },
                onError: (error) => {
                    toast.error('Error al eliminar el producto', { position: 'top-right' })
                    console.log(error)
                }
            })
            console.log(`Eliminando el producto con ID: ${productToDelete}`);
            // Cerrar el modal después de la eliminación
            setShowModal(false);
        }
    };

    if (isLoading) <CustomFullScreanLoading />

    return (
        <>
            <div className="flex justify-between items-center">
                <AdminTitle
                    title="Productos"
                    subtitle="Aqui puedes ver y administrar tus productos"
                />

                <div className="flex justify-end mb-10 gap-4">

                    <Link to={'/admin/products/new'}>
                        <Button>
                            <PlusIcon />
                            Nuevo productos
                        </Button>
                    </Link>
                </div>
            </div>


            <Table className="bg-white p-10 shadow-xs border border-gray-200 mb-10">
                <TableHeader>
                    <TableRow>
                        <TableHead>Imagen</TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Inventario</TableHead>
                        <TableHead>Tallas</TableHead>
                        <TableHead>Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data?.products.map(product => (
                        <TableRow key={product.id}>
                            <TableCell>
                                <img
                                    src={product.images[0]} // "https://placehold.co/250x250"
                                    alt={product.title}
                                    className="w-20 h-20 object-cover rounded-md"
                                />
                            </TableCell>
                            <TableCell>
                                <Link to={`/admin/products/${product.id}`} className="hover:text-blue-500">
                                    {product.title}
                                </Link>
                            </TableCell>
                            <TableCell>{currencyFormater(product.price)}</TableCell>
                            <TableCell>{product.gender}</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell>{product.sizes.join(', ')}</TableCell>
                            <TableCell>
                                <div className="flex gap-4 items-center">
                                    <Link to={`/admin/products/${product.id}`}>
                                        <PencilIcon className="w-4 h-4 text-blue-500" />
                                    </Link >
                                    <button
                                        type="button"
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setProductToDelete(product.id); // Cambia 123 al ID del producto a eliminar
                                            setShowModal(true);
                                        }}>
                                        <TrashIcon className="w-4 h-4 text-red-500" />
                                    </button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Modal de confirmación */}
            {showModal && (
                <div className="fixed inset-0 flex justify-center items-center bg-black" style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}>
                    <div className="bg-white p-6 rounded-lg shadow-xl w-1/3 text-center space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">¿Estás seguro de eliminar este producto?</h3>
                        <div className="mt-4 flex justify-center gap-4">
                            <button
                                className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md shadow-md transform transition duration-200 ease-in-out cursor-pointer"
                                onClick={handleDelete}
                            >
                                Confirmar
                            </button>
                            <button
                                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-md shadow-md transform transition duration-200 ease-in-out cursor-pointer"
                                onClick={() => setShowModal(false)}
                            >
                                Anular
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <CustomPagination totalPages={data?.pages || 0} />
        </>
    )
}