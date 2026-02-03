import request from 'supertest';
import { initializeApp } from '../helpers/server.helper';

function mockedLoggerFunc(msg: string) {
    return msg;
}

jest.mock('../logger', () => ({
    logger: {
        info: jest.fn(mockedLoggerFunc),
        error: jest.fn(mockedLoggerFunc),
        warn: jest.fn(mockedLoggerFunc),
        debug: jest.fn(mockedLoggerFunc),
    },
}));

jest.mock('../instances', () => ({
    propertyService: {
        getAll: jest.fn().mockResolvedValue({ properties: [], total: 0, page: 1, pages: 0 }),
        getById: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
    },
    mongoService: {},
}));

describe('Server', () => {
    const app = initializeApp();

    describe('Health', () => {
        test('GET /health returns 200 and status ok', async () => {
            const res = await request(app).get('/health');

            expect(res.status).toBe(200);
            expect(res.body).toEqual({ status: 'ok' });
        });
    });

    describe('GraphQL', () => {
        test('POST /graphql accepts getProperties query', async () => {
            const res = await request(app)
                .post('/graphql')
                .set('Content-Type', 'application/json')
                .send({ query: 'query { getProperties(page: 1, limit: 10) { total page pages } }' });

            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('data');
            expect(res.body.data.getProperties).toMatchObject({ total: 0, page: 1, pages: 0 });
        });
    });
});