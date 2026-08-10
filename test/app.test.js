import request from "supertest";
import { describe, it, expect } from "vitest";

import app from "../app.js";


describe("Calculator API", () => {

    it("should add two numbers", async () => {
        const response = await request(app)
            .post("/add")
            .send({ a: 10, b: 5 });

        expect(response.status).toBe(200);
        expect(response.body.result).toBe(15);
    });

    it("should subtract two numbers", async () => {
        const response = await request(app)
            .post("/subtract")
            .send({ a: 10, b: 5 });

        expect(response.status).toBe(200);
        expect(response.body.result).toBe(5);
    });

    it("should multiply two numbers", async () => {
        const response = await request(app)
            .post("/multiply")
            .send({ a: 10, b: 5 });

        expect(response.status).toBe(200);
        expect(response.body.result).toBe(50);
    });

    it("should divide two numbers", async () => {
        const response = await request(app)
            .post("/divide")
            .send({ a: 10, b: 5 });

        expect(response.status).toBe(200);
        expect(response.body.result).toBe(2);
    });

    it("should reject division by zero", async () => {
        const response = await request(app)
            .post("/divide")
            .send({ a: 10, b: 0 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Cannot divide by zero");
    });

});