import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('Get protected products', async ({ request }) => {

    // 🔥 Read token from file
    const tokenFile = JSON.parse(
        fs.readFileSync(
            path.resolve(__dirname, '../token.json'),
            'utf-8'
        )
    );

    const response = await request.get(


        `${process.env.API_URL}/products`,
        {
            headers: {
                Authorization: `Bearer ${tokenFile.token}`
            }
        }
    );

    console.log("Protected Status:", response.status());
    console.log("Protected Response:", await response.text());

    expect(response.status()).toBe(200);
});
test('Login using env credentials', async ({ request }) => {

    const response = await request.post(`${process.env.API_URL}/auth/login`, {
        data: {
            username: process.env.EMAIL,
            password: process.env.PASSWORD
        }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    const token = body.accessToken;

    console.log('Generated Token:', token);
});


