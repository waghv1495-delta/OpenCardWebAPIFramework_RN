
import{test,expect} from '../../src/fixtures/apifixtures'

const TOKEN = process.env.API_TOKEN;

let AUTH_HEADER = {
Authorization: `Bearer ${TOKEN}`
}

let userID :number;

test.describe.serial('running E2E go rest crud apis test',()=>{
// GET Test:

test ('@smoke @regression GET API - get all users',async ({apiHelper})=>{
let response = await apiHelper.get('/public/v2/users',AUTH_HEADER)
expect(response.status).toBe(200);
expect(response.body.length).toBeGreaterThan(0);
})

// POST Test:
test ('@regression POST API - create a users',async ({apiHelper})=>{
   let userData=    {
        name: 'Dhruv Sharma',
        email: `dhruv_sharma_${Date.now()}@ravii.com`,
        gender: 'male',
        status: 'active'
    };
let response = await apiHelper.post('/public/v2/users',userData,AUTH_HEADER)
//console.log((response.status));
expect((response).status).toBe(201);
userID = response.body.id;
console.log(userID);

})

// PUT Test:
test ('@regression PUT API - update a users',async ({apiHelper})=>{
   let userData= {
        name: "Dhruv Sharma",
      //  email: "dhruv_sharma_2@ravii.com",
        status: "inactive"
    }
let response = await apiHelper.put(`/public/v2/users/${userID}`,userData , AUTH_HEADER)
expect((response).status).toBe(200);
expect(response.body.name).toBe(userData.name);

})


// Delete Test:
test ('@regression DELETE API - delete a users',async ({apiHelper})=>{

let response = await apiHelper.delete(`/public/v2/users/${userID}` , AUTH_HEADER)
expect((response).status).toBe(204);

})


})