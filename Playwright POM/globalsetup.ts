import fs from 'fs';
import { request } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.resolve(__dirname, 'env/.env')
});

async function globalSetup() {

    console.log("API_URL:", process.env.API_URL);
    console.log("EMAIL:", process.env.EMAIL);
    console.log("PASSWORD:", process.env.PASSWORD);
    const apiContext = await request.newContext({
        baseURL: process.env.API_URL
    });

    const response = await apiContext.post('/auth/login', {
        headers: {
            'Content-Type': 'application/json'
        },
        data: {
            username: process.env.EMAIL,
            password: process.env.PASSWORD
        }
    });

    console.log("Login Status:", response.status());

    const body = await response.json();

    if (response.status() !== 200) {
        console.log("Login Error:", body);
        throw new Error('Login Failed');
    }

    // 🔥 Save token to file
    fs.writeFileSync(
        path.resolve(__dirname, 'token.json'),
        JSON.stringify({ token: body.accessToken }, null, 2)
    );

    console.log("Token saved successfully");
}

export default globalSetup;