const request = require("supertest");
const app = require("../app");

describe("POST /stock", () => {
  // Valid case: 100 in stock, 40 sold -> 60 remaining
  test("returns remaining stock for valid input", async () => {
    const res = await request(app).post("/stock").send({ quantity: 100, sold: 40 });

    expect(res.statusCode).toBe(200);
    expect(res.body.remaining).toBe(60);
  });

  // Invalid case: sold is greater than quantity -> HTTP 400
  test("returns 400 when sold is greater than quantity", async () => {
    const res = await request(app).post("/stock").send({ quantity: 10, sold: 25 });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});


