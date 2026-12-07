import { test, expect, APIResponse, request } from '@playwright/test';

let AUTH_TOKEN = {
    Authorization: 'Bearer gorest_fydD9BBL6f83aCiTHuqP5ty2gdkobsVzgFoGWlfHGaQ0sJgUh'
};


test('get all users api test', async ({ request }) => {
    let response: APIResponse = await request.get('https://gorest.co.in/public/v2/users', {
        headers: AUTH_TOKEN
    });

    let jsonBody = await response.json();
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

    expect(response.status()).toBe(200);
});

test('create a user POST api test', async ({ request }) => {
   
   // user JS object :
   let userData=    {
        name: "Dhruv Sharma",
        email: "dhruv_sharma_49200123456@ravii.com",
        gender: "male",
        status: "active"
    }

    let response: APIResponse = await request.post('https://gorest.co.in/public/v2/users', {
        headers: AUTH_TOKEN,
        data : userData
    });

    let jsonBody = await response.json();
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

        expect(response.status()).toBe(201);
});

test('update a user PUT api test', async ({ request }) => {
   
   // user JS object :
   let userData=    {
        name: "Dhruv Sharma",
        email: "dhruv_sharma_492001234567@ravii.com",
        gender: "male",
        status: "active"
    }

    let response: APIResponse = await request.put('https://gorest.co.in/public/v2/users/8724486', {
        headers: AUTH_TOKEN,
        data : userData
    });

    let jsonBody = await response.json();
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());

        expect(response.status()).toBe(200);
});

test('delete a user DELETE api test', async ({ request }) => {


    let response: APIResponse = await request.delete('https://gorest.co.in/public/v2/users/8724486', {
        headers: AUTH_TOKEN,
    });

    console.log(response.status());
    console.log(response.statusText());

        expect(response.status()).toBe(204);
});

