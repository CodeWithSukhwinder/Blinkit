import { Customer, DeliveryPartner } from "../../models/index.js";

export const updateUser = async (req, reply) => {
  try {
    const { userId } = req.user;
    const updateData = req.body;

    let user =
      (await Customer.findById(userId)) ||
      (await DeliveryPartner.findById(userId));

    if (!user) {
      return reply.status(404).send({ message: "user not found!" });
    }

    let UserModel;
    if (user.role == "Customer") {
      UserModel = Customer;
    } else if (user.role === "DeliveryPartner") {
      UserModel = DeliveryPartner;
    } else {
      return reply.status(404).send({ message: "Invalid user Role!" });
    }

    const UpdatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!UpdatedUser) {
      return reply.status(404).send({ message: "user not found!" });
    }

    return reply.send({
        message:"User updated Sucessfully!",
        user: UpdatedUser
    });
  } catch (error) {
    return reply.status(500).send({ message: "Failed to Update User!" , error});
  }
};
