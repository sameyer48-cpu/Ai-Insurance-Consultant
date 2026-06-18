import request from "supertest";
import { describe, test, expect } from "@jest/globals";
import app from "../../server.js";

const OPENING_QUESTION =
  "I'm Tina from Turners, I help you to choose right insurance policy.  May I ask you a few personal questions to make sure I recommend the best policy for you?.";

describe("Post/ api/consultation", () => {
  test("is scaffolded and ready for the interview implementations", async () => {
    const response = await request(app)
      .post("/api/consultation/start")
      .send({});
    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Opt-in is required for the consultation.",
    );
  });

  describe(" valid scenarios ", () => {
    test("Start consultation returns a valid response", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "yes" });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes");
      expect(response.body.isComplete).toBe(false);
      expect(response.body.allMessages[0].content).toBe(OPENING_QUESTION);
    });

    test("handles cases where opt-in has mixed case letters", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "YeS" });
      expect(response.status).toBe(200);
      expect(response.body.allMessages[0].content).toBe(OPENING_QUESTION);
    });

    test("handles cases where opt-in has leading/trailing whitespace", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "  yes  " });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes");
      expect(response.body.allMessages[0].content).toBe(OPENING_QUESTION);
    });

    test("handles cases where opt-in has special characters", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "yes!@#" });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes!@#");
      expect(response.body.allMessages[0].content).toBe(OPENING_QUESTION);
    });
  });

  describe(" Opt-in invalid scenarios", () => {
    test("returns error for missing opt-in", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({});
      expect(response.status).toBe(400);
      expect(response.body.error).toBe(
        "Opt-in is required for the consultation.",
      );
    });

    test("returns error for opt-in with only whitespace", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "     " });
      expect(response.status).toBe(400);
      expect(response.body.error).toBe(
        "Opt-in is required for the consultation.",
      );
    });

    test("returns error for opt-in with no response", async () => {
      const response = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "no" });
      expect(response.status).toBe(400);
      expect(response.body.error).toBe(
        "Opt-in you have chosen not to participate.",
      );
    });
  });

  describe(" Conversation messages valid scenarios ", () => {
    test("Respond to consultation returns a valid response", async () => {
      const response = await request(app)
        .post("/api/consultation/respond")
        .send({
          optIn: "yes",
          allMessages: [
            {
              role: "user",
              content:
                "I own a 5-year-old sedan and want to make sure I have the best coverage for it.",
            },
          ],
        });
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.allMessages)).toBe(true);
      expect(response.body.allMessages.at(-1).role).toBe("consultant");
      expect(typeof response.body.allMessages.at(-1).content).toBe("string");
    });

    test("handles cases where messages are case insensitive", async () => {
      const response = await request(app)
        .post("/api/consultation/respond")
        .send({
          optIn: "yes",
          allMessages: [
            {
              role: "user",
              content:
                "I OWN A 5-YEAR-OLD SEDAN AND WANT TO MAKE SURE I HAVE THE BEST COVERAGE FOR IT.",
            },
          ],
        });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes");
      expect(response.body.allMessages.at(-1).role).toBe("consultant");
      expect(typeof response.body.allMessages.at(-1).content).toBe("string");
    });

    test("handles cases where messages have leading/trailing whitespace", async () => {
      const response = await request(app)
        .post("/api/consultation/respond")
        .send({
          optIn: "yes",
          allMessages: [
            {
              role: "user",
              content:
                "   I own a 5-year-old sedan and want to make sure I have the best coverage for it.   ",
            },
          ],
        });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes");
      expect(response.body.allMessages.at(-1).role).toBe("consultant");
      expect(typeof response.body.allMessages.at(-1).content).toBe("string");
    });

    test("handles cases where messages have special characters", async () => {
      const response = await request(app)
        .post("/api/consultation/respond")
        .send({
          optIn: "yes",
          allMessages: [
            {
              role: "user",
              content:
                "I own a 5-year-old sedan and want to make sure I have the best coverage for it!@#",
            },
          ],
        });
      expect(response.status).toBe(200);
      expect(response.body.optIn).toBe("yes");
      expect(response.body.allMessages.at(-1).role).toBe("consultant");
      expect(typeof response.body.allMessages.at(-1).content).toBe("string");
    });
  });

  // Note: More tests for conversation flow and edge cases can be added here as needed

  describe("Full consultation flow", () => {
    test("Can have a multi-turn conversation", async () => {
      const start = await request(app)
        .post("/api/consultation/start")
        .send({ optIn: "yes" });

      expect(start.status).toBe(200);
      let messages = start.body.allMessages;
      // Simulate a multi-turn conversation with 2 user responses and consultant replies Eventhogh typically need min 5 for app but only 2 are needed for testing.
      for (let index = 0; index < 2; index++) {
        const response = await request(app)
          .post("/api/consultation/respond")
          .send({
            optIn: "yes",
            allMessages: [
              ...messages,
              { role: "user", content: `Answer ${index + 1}` },
            ],
            answeredQuestionCount: index + 1,
          });

        expect(response.status).toBe(200);
        expect(response.body.allMessages.at(-1).role).toBe("consultant");
        messages = response.body.allMessages;
      }
    });
  });
});
