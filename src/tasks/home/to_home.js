import { request } from '@playwright/test';

class HomeApi {

    static async getAllProducts() {
        const apiContext = await request.newContext();

        return await apiContext.get(
            'https://fakestoreapi.com/products'
        );
    }

    static async getProductById(id) {
        const apiContext = await request.newContext();

        return await apiContext.get(
            `https://fakestoreapi.com/products/${id}`
        );
    }

    static async createProduct(product) {
        const apiContext = await request.newContext();

        return await apiContext.post(
            'https://fakestoreapi.com/products',
            {
                data: product
            }
        );
    }

    static async updateProduct(id, product) {
        const apiContext = await request.newContext();

        return await apiContext.put(
            `https://fakestoreapi.com/products/${id}`,
            {
                data: product
            }
        );
    }

    static async deleteProduct(id) {
        const apiContext = await request.newContext();

        return await apiContext.delete(
            `https://fakestoreapi.com/products/${id}`
        );
    }
}

export default HomeApi;