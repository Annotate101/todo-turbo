import express from "express";
import { prisma } from "@repo/db/prisma";
const app = express();

app.use(express.json());

app.get("/users", async (req, res) => {
	try {
		const users = await prisma.user.findMany();
		res.json({
			users,
		});
	} catch (e) {
		res.status(500).json({
			msg: "error fetching users",
			e,
		});
	}
});

app.post("/user", async (req, res) => {
	const { username, password } = req.body;
	if (!username || !password) {
		res.status(400).json({
			error: "Username and password are required",
		});
		return;
	}
	try {
		const user = await prisma.user.create({
			data: {
				username,
				password,
			},
		});
		res.json({
			user,
		});
	} catch (error) {
		res.json({
			error,
		});
	}
});

app.listen(8080);
