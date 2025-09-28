const request = require('supertest');
const app = require('../server');
const User = require('../userModel');


describe('User API', () => {
    test('should create a new user', async () => {
        const userData = {
            name: 'John Doe',
            email: 'john@example.com',
            age: 30,
            city: 'New York'
        };

        const response = await request(app)
            .post('/api/users')
            .send(userData)
            .expect(201);
        
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('User created successfully');
    });

    test('should fail to create user without required fields', async () => {
      const userData = {
        age: 30,
        city: 'New York'
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Error creating user');
    });
});