import prisma from "../database.js";

const UserController = {
  // get
  async index(req, res) {
    const users = await prisma.user.findMany();
    res.json(users);
  },

  // post
  async store(req, res) {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required." });
    }

    try {
      const user = await prisma.user.create({
        data: { name, email },
      });
      res.status(201).json(user);
    } catch (error) {
      // P2002 is the prisma code for "unique constraint failed"
      if (error.code === "P2002") {
        return res
          .status(409)
          .json({ error: "This email is already registered." });
      }
      res.status(500).json({ error: "Internal server error." });
    }
  },

  // get by id
  async show(req, res) {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: Number(id) }, // express treat params as string, prisma need it as int
    });

    if (!user) {
      return res.status(404).json({error: "User not found."})
    }

    res.json(user)
  },

  // put
  async update(req, res) {
    const {id} = req.params
    const {name, email } = req.body

    try {
      const user = await prisma.user.update({
        where: {id: Number(id)},
        data: {name, email}
      })
      res.json({message: "User updated successfully.", user})
    } catch (error) {
      // prisma code for "Record to update not found"
      if (error.code === "P2025") {
        return res.status(404).json({error: "User not found."})
      }
      res.status(500).json({error: "Error during update."})
    }
  },

  // delete
  async delete(req, res) {
    const {id} = req.params

    try {
      await prisma.user.delete({
        where: {id: Number(id)}
      })
      res.status(204).send()
    } catch (error) {
      // prisma code for "Record to delete not found"
      if (error.code === "P2025") {
        return res.status(404).json({error: "User not found"})
      }
      res.status(500).json({error: "Error during deletion."})
    }
  }
};

export default UserController