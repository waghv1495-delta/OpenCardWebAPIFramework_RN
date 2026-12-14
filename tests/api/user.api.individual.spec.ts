import { ApiHelper } from '../../src/api/ApiHelper';
import { test, expect } from '../../src/fixtures/apifixtures'


const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
    Authorization: `Bearer ${TOKEN}`
}
// helper - generic function -- create a user ( POST call)
async function createUser(apiHelper: any) {
    let userData = {
        name: 'apiautomation',
        email: `apiautomation${Date.now()}@ravii.com`,
        gender: 'male',
        status: 'active'
    };
    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER)
    expect((response).status).toBe(201);
    return response.body;

}

// Test 1: create a user test + verify : AAA
// POST -----> userID -----> GET/userID -----> verify
test('@regression Create a user test', async ({ apiHelper }) => {
    // 1. Create User
    let userResponse = await createUser(apiHelper);
    // 2. get a User
    let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('apiautomation');
})


// Test 2: update a user test + verify : AAA
// POST -----> userID -----> GET/userID -----> PUT/userID -----> GET/userID -----> verify
test('@regression update a user test', async ({ apiHelper }) => {
    // 1. Create User
    let userResponse = await createUser(apiHelper);
    // 2. get a User
    let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('apiautomation');

    // 3. Update a user:
    let userUpdateData = {
        name: 'apiautomation-update',
        status: 'inactive'
    };
    let updateResponse = await apiHelper.put(`/public/v2/users/${userResponse.id}`, userUpdateData, AUTH_HEADER)
    expect(updateResponse.status).toBe(200);
    expect.soft(updateResponse.body.name).toBe(userUpdateData.name);
    expect.soft(updateResponse.body.status).toBe(userUpdateData.status);

    // 4. Get a user
    getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe(userUpdateData.name);
    expect.soft(getResponse.body.status).toBe(userUpdateData.status);
})


// Test 3: Delete a user test + verify : AAA
// POST -----> userID -----> GET/userID -----> Delete/userID(204) -----> GET/userID(404) -----> verify
test('@regression Delete a user test', async ({ apiHelper }) => {
    // 1. Create User
    let userResponse = await createUser(apiHelper);
    // 2. get a User
    let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe('apiautomation');

    // 3. Delete a user
    let updateResponse = await apiHelper.delete(`/public/v2/users/${userResponse.id}`, AUTH_HEADER)
    expect(updateResponse.status).toBe(204);

    // 4. Get a user
    getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);

    expect(getResponse.status).toBe(404);
    expect(getResponse.body.message).toBe('Resource not found');
})
