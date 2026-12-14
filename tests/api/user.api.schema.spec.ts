

// schema : type of response data
// ajv -- node lib for schema validation
// npm install ajv

import { test, expect } from '../../src/fixtures/apifixtures'
import Ajv from "ajv"
import fs from "fs"

const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
    Authorization: `Bearer ${TOKEN}`
}

// setup teh AJV
let ajv = new Ajv();

// define JSON schema:

// let userSchema = {

//     "type": "object",
//     "properties": {
//         "id": {
//             "type": "number"
//         },
//         "name": {
//             "type": "string"
//         },
//         "email": {
//             "type": "string"
//         },
//         "gender": {
//             "type": "string"
//         },
//         "status": {
//             "type": "string"
//         }
//     },
//     "required": [
//         "id",
//         "name",
//         "email",
//         "gender",
//         "status"
//     ]
// }

let userArraySchema =   {"type": "array",
  "items": JSON.parse(fs.readFileSync('./src/schema/userschema.json','utf-8'))
}
test('@smoke get a users -  schema test ', async ({ apiHelper }) => {
    let userData = {
        name: 'Dhruv Sharma',
        email: `dhruv_sharma_${Date.now()}@ravii.com`,
        gender: 'male',
        status: 'active'
    };
    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER)
    //console.log((response.status));
    expect((response).status).toBe(201);
    let userID = response.body.id;
    console.log(userID);

    // get a user:
    let getUserResponse = await apiHelper.get(`/public/v2/users/${userID}`, AUTH_HEADER);
    expect((getUserResponse).status).toBe(200);

    // verify the response schema:

    let validate = ajv.compile(JSON.parse(fs.readFileSync('./src/schema/userschema.json','utf-8')));
    let isSchemaValid = validate(getUserResponse.body);

    if (!isSchemaValid) {
        console.log("Schema Error :", validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();
})

test('@smoke get all users -  schema test ', async ({ apiHelper }) => {
    // get all user:

    let getUsersResponse = await apiHelper.get(`/public/v2/users`, AUTH_HEADER);
    expect((getUsersResponse).status).toBe(200);

    // verify the response schema:

    let validate = ajv.compile(userArraySchema);
    let isSchemaValid = validate(getUsersResponse.body);

    if (!isSchemaValid) {
        console.log("Schema Error :", validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();

})