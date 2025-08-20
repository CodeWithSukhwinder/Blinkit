import Order from "../../models/order.js";
import Branch from "../../models/branch.js";
import { Customer, DeliveryPartner } from "../../models/user.js";

export const createOrder = async (req, reply) => {
  try {
    const { userId } = req.user;
    const { items, branch, totalPrice } = req.body;

    const CustomerData = await Customer.findById(userId);
    const branchData = await Branch.findById(branch);

    if (!CustomerData) {
      return reply.status(404).send({ message: "Customer not found!" });
    }

    const newOrder = new Order({
      customer: userId,
      items: items.map((item) => ({
        id: item.id,
        item: item.item,
        count: item.count,
      })),
      branch,
      totalPrice,
      deliveryLocation: {
        latitude: CustomerData.liveLocation.latitude,
        longitude: CustomerData.liveLocation.longitude,
        address: CustomerData.address || "no address available",
      },
      pickupLocation: {
        latitude: branchData.liveLocation.latitude,
        longitude: branchData.liveLocation.longitude,
        address: branchData.address || "no address available",
      },
    });

    const savedOrder = await newOrder.save();
    return reply.status(201).send(savedOrder);
  } catch (error) {
    return reply.status(500).send({ message: "Failed to create Order",  error: error.message });
  }
};

export const confirmOrder = async (req, reply) => {
  try {
    const { orderId } = req.params;
    const { userId } = req.user;
    const { deliveryPersonLocation } = req.body;

    const deliveryPerson = await DeliveryPartner.findById(userId);
    if (!deliveryPerson) {
      return reply.status(404).send({ message: "Delivery person not Found!" });
    }
    const order = await Order.findById(orderId);
    if (!order)
      return reply.status(404).send({ message: "order not Found!" });

    if (order.status !== "available") {
      return reply.status(404).send({ message: "Order is  not Available!" });
    }
    order.status = "confirmed";
    order.deliveryPartner=userId;
    order.deliveryPersonLocation = {
      latitude: deliveryPersonLocation?.latitude,
      longitude: deliveryPersonLocation?.longitude,
      address: deliveryPersonLocation.address || "",
    };
    

    req.server.io.to(orderId).emit("orderConfirmed", order);

    await order.save();
    return reply.send(order);
  } catch (error) {
    return reply
      .status(404)
      .send({ message: "Failed to Confirm Order", error });
  }
};

export const updateOrderStatus = async (req, reply) => {
  try {
    const { orderId } = req.params;
    const { status, deliveryPersonLocation } = req.body;

    const { userId } = req.user;

    const deliveryPerson = await DeliveryPartner.findById(userId);
    if (!deliveryPerson) {
      return reply.status(404).send({ message: "Delivery peson not founf" });
    }

    const order = await Order.findById(orderId);
    if (!order) return reply.status(404).send({ message: "order  not Found!" });

    if (["cancelled", "delivered"].includes(order.status)) {
      return reply.status(404).send({ message: "Order is  not Available!" });
    }

    if (order.deliveryPartner.toString() !== userId) {
      return reply.status(403).send({ message: "unauthorized" });
    }
    order.status = status;

    order.deliveryPersonLocation = deliveryPersonLocation;

    await order.save();

    req.server.io.to(orderId).emit("liveTrackingUpdates", order);
    return reply.send(order);
  } catch (error) {
    return reply
      .status(404)
      .send({ message: "Failed to  updateOrderStatus", error });
  }
};

export const getOrders = async (req, reply) => {
  try {
    const { status, customerId, deliveryPartnerId, branchId } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }
    if (customerId) {
      query.customer = customerId;
    }
    if (deliveryPartnerId) {
      query.deliveryPartnerId = deliveryPartnerId, 
      query.branch = status;
    }

    const orders = await Order.find(query).populate(
      "customer branch items.item deliveryPartner"
    );

    return reply.send(orders);
  } catch (error) {
    return reply
      .status(404)
      .send({ message: "Failed to reterive orders", error });
  }
};

export const getOrderById = async (req, reply) => {
  try {
    const { orderId } = req.params;

    const order = await Order.find(order).populate(
      "customer branch items.item deliveryPartner"
    );

    if (!order) {
      reply.status(404).send({ message: "Order not found" });
    }

    return reply.send(order);
  } catch (error) {
    return reply
      .status(404)
      .send({ message: "Failed to reterive order", error });
  }
};
