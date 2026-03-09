import { test, expect } from '@playwright/test';
import { api } from '../src/api/apiClient';

test('GET users', async () => {
    const response = await api.get('/users');
    console.log('Response data:', response.data);
    expect(response.status).toBe(200);
    expect(response.data.length).toBeGreaterThan(0);
});


test('Create new post', async () => {
    const response = await api.post('/posts', {
        title: 'API Testing',
        body: 'Learning Playwright API',
        userId: 1
    });

    expect(response.status).toBe(201);
    expect(response.data.title).toBe('API Testing');
});

test('Update post', async () => {
    const response = await api.put('/posts/1', {
        id: 1,
        title: 'Updated Title',
        body: 'Updated Body',
        userId: 1
    });

    expect(response.status).toBe(200);
    expect(response.data.title).toBe('Updated Title');
});


test('Delete post', async () => {
    const response = await api.delete('/posts/1');

    expect(response.status).toBe(200);
});

test('Validate response time', async () => {
    const start = Date.now();

    const response = await api.get('/users');

    const duration = Date.now() - start;

    console.log('Response time:', duration);

    expect(duration).toBeLessThan(2000);
});


test('GET users - deep validation', async () => {

    const response = await api.get('/users');

    // 1️⃣ Status validation
    expect(response.status).toBe(200);

    // 2️⃣ Response should be array
    expect(Array.isArray(response.data)).toBeTruthy();
    expect(response.data.length).toBeGreaterThan(0);

    const firstUser = response.data[0];

    // 3️⃣ Required top-level fields
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('name');
    expect(firstUser).toHaveProperty('email');
    expect(firstUser).toHaveProperty('address');
    expect(firstUser).toHaveProperty('company');

    // 4️⃣ Data type validation
    expect(typeof firstUser.id).toBe('number');
    expect(typeof firstUser.name).toBe('string');
    expect(typeof firstUser.email).toBe('string');

    // 5️⃣ Email format validation
    expect(firstUser.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

    // 6️⃣ Nested object validation - address
    expect(firstUser.address).toHaveProperty('street');
    expect(firstUser.address).toHaveProperty('city');
    expect(firstUser.address).toHaveProperty('zipcode');

    expect(typeof firstUser.address.city).toBe('string');

    // 7️⃣ Nested object validation - company
    expect(firstUser.company).toHaveProperty('name');
    expect(firstUser.company).toHaveProperty('catchPhrase');

    // 8️⃣ Business logic validation example
    expect(firstUser.id).toBeGreaterThan(0);

});
