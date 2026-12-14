import { test, expect } from '../../src/fixtures/apifixtures'

let tokenID: string;

test.beforeEach('generate the token', async ({ request }) => {
    let creds =
    {
        "username": "admin",
        "password": "password123"
    }

    let authResponse = await request.post('https://restful-booker.herokuapp.com/auth',
        {
            headers:
            {
                'Content-Type': 'application/json'
            },
            data: creds
        });

    expect(authResponse.status()).toBe(200);
    let jsonResponse = await authResponse.json();
    console.log('Auth API response:', jsonResponse);
    tokenID = jsonResponse.token;
}
)


test('@regression booking CRUD with token', async ({ request }) => {
    let bookingData =
    {
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }
    // 1. create a new booking : post -- no token needed
    let bookingResponse = await request.post(`https://restful-booker.herokuapp.com/booking`, {
        headers: {
            'Content-Type': 'application/json'
        },
        data: bookingData
    })
    expect(bookingResponse.status()).toBe(200);
    let bookingjson = await bookingResponse.json();
    let bookingID = bookingjson.bookingid;
    console.log('Booking ID :', bookingID);

    // 2. Update a booking by bookingID : needs token
    let updateBookingResponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
        headers: {
            'Cookie': `token=${tokenID}`
        },
        data: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 121,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Lunch"
        }

    })
    expect(updateBookingResponse.status()).toBe(200);
    expect((await updateBookingResponse.json()).totalprice).toBe(121);
expect((await updateBookingResponse.json()).additionalneeds).toBe('Lunch');

// 3. Delete a booking by bookingID: needs token

let deleteResponse=await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
        headers: {
            'Cookie': `token=${tokenID}`
        }
        
  
})
expect(deleteResponse.status()).toBe(201);
})