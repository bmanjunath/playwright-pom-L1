import { test, expect } from '@playwright/test';
import { getToken } from '../src/utils/tokenmanager';

const API_URL = process.env.API_URL;

test.describe('Products API Tests', () => {


    test('@smoke @api Get product', async ({ request }) => {

        const token = getToken();

        const response = await request.get(
            `${API_URL}/products/1`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("GET Status:", response.status());

        const body = await response.json();
        console.log("GET Body:", body);

        expect(response.status()).toBe(200);
        expect(body.id).toBe(1);
        expect(body).toHaveProperty('title');
        expect(body).toHaveProperty('price');
    });


    test('@regression @api Add product', async ({ request }) => {

        const token = getToken();

        const response = await request.post(
            `${API_URL}/products/add`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: {
                    title: "Playwright Testing Product",
                    price: 100
                }
            }
        );

        console.log("POST Status:", response.status());

        const body = await response.json();
        console.log("POST Body:", body);

        expect(response.status()).toBe(201);
        expect(body.title).toBe("Playwright Testing Product");
    });


    test('@smoke @regression @api Delete product', async ({ request }) => {

        const token = getToken();

        const response = await request.delete(
            `${API_URL}/products/1`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("DELETE Status:", response.status());

        const body = await response.json();
        console.log("DELETE Body:", body);

        expect(response.status()).toBe(200);
        expect(body.id).toBe(1);
    });

});