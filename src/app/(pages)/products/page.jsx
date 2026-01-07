import ProductPage from '@/components/layout/ProductPage';
import NotFound from '@/components/NotFound';
import React from 'react';

const getProducts = async () => {
    const res = await fetch('http://localhost:3000/api/products', {cache: 'no-store'});
    const data = await res.json();
    return data;
};

const page = async () => {

    const products = await getProducts();

 



    return (
        <div className='py-40'>
            <h2 className='text-4xl font-bold text-center mb-5'>All Products</h2>
           <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {products.map(product => <ProductPage key={product._id} product={product}></ProductPage>)}
           </div>
        </div>
    );
};

export default page;