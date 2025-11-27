
const request = require('supertest');
const express = require('express');
const apiRouter = require('../api');

const app = express();
app.use(express.json());
app.use('/api', apiRouter);

describe('CRUD Endpoints /api/users', () => {
    test('GET /api/users should return all users', async () => {
        const res = await request(app).get('/api/users');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test('GET /api/users/:id should return a user', async () => {
        const res = await request(app).get('/api/users/1');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', 1);
    });

    test('POST /api/users should create a new user', async () => {
        const newUser = { id: 3, name: 'Alice' };
        const res = await request(app).post('/api/users').send(newUser);
        expect(res.statusCode).toBe(201);
        expect(res.body).toMatchObject(newUser);
    });

    test('PUT /api/users/:id should update a user', async () => {
        const updatedData = { name: 'John Updated' };
        const res = await request(app).put('/api/users/1').send(updatedData);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('name', 'John Updated');
    });

    test('DELETE /api/users/:id should delete a user', async () => {
        const res = await request(app).delete('/api/users/2');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', 2);
    });
});
