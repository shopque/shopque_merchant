'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GetProductById } from '@/shared/apis/Products/client';
import UpdateRequestForm from '@/shared/components/Comp/Requests/UpdateRequestForm';
import Toaster from '@/shared/handlers/Custom/Toaster';
import { Button } from '@/shared/components/Reusable/button';

export default function CreateUpdateRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('product_id');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const result = await GetProductById(productId);
      if (result && result.status === 'success') {
        setProduct(result.data.product);
      } else {
        Toaster({
          type: 'error',
          text: 'Failed to load product',
        });
        router.push('/merchant/products');
      }
      setLoading(false);
    };

    if (!productId) {
      Toaster({
        type: 'error',
        text: 'No product selected',
      });
      router.push('/merchant/products');
      return;
    }

    fetchProduct();
  }, [productId, router]);

  if (loading) {
    return (
      <div className="p-12 text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-gray-500">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-12 text-center !pr-6">
        <div className="text-4xl mb-4">❌</div>
        <p className="text-gray-500 mb-4">Product not found</p>
        <Button onClick={() => router.push('/merchant/products')} size="md">
          Back to Inventory
        </Button>
      </div>
    );
  }

  return <UpdateRequestForm product={product} isUpdating={true} />;
}
