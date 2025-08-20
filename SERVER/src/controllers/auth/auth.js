import { Customer,DeliveryPartner } from "../../models/index.js";
import jwt from 'jsonwebtoken';

const generateTokens = (user)=>{
  const  accessToken = jwt.sign(
        {userId: user._id, role:user.role},
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:"1d"},
    );
    const  refreshToken = jwt.sign(
        {userId: user._id, role:user.role},
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn:"1d"  }
    );

    return{accessToken,refreshToken};
};

export const loginCustomer = async (req,reply) => {

    try {
        const {phone} = req.body;
        let customer = await Customer.findOne({ phone });
        if (!customer) {
            customer = new Customer({
                phone,
                role:"Customer",
                isActivated: true,
            });

            await customer.save();
            
        }


        const {accessToken, refreshToken} = generateTokens (customer);

        return reply.send({
                message: customer ? "Login Suucessfull" : "Customer created and logged in",
                accessToken,
                refreshToken,
                customer,
        });
    } catch (error) {
        return reply.status(500).send({messsage:"An error occured" , error})
    }
    
};

export const loginDeliveryPartner = async (req,reply) => {

    try {
        const {email,password} = req.body;
        let deliveryPartner = await DeliveryPartner.findOne({ email });
        if (!deliveryPartner) {
           
            return reply.status(404).send({meassage:"DeliveryPartner not found" })
        }

        const isMatch = password === deliveryPartner.password;
        if (!isMatch) {

            return reply.status(404).send({meassage:"Invalid Credetials" })
        }

        const {accessToken, refreshToken} = generateTokens (deliveryPartner);

        return reply.send({
                message:  "Login Suucessfull", 
                accessToken,
                refreshToken,
                deliveryPartner,
        })
    } catch (error) {
        return reply.status(500).send({meassage:"An error occured" , error})
    }
    
};


export const refreshToken = async (req, reply) => {
    const {refreshToken} = req.body;

    if (!refreshToken) {
        return reply.status(403).send({message:"refreshToken is required"})
        
    }
    try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        let user;
        if (decoded.role === "Customer") {
            user = await Customer.findById(decoded.userId);
            
        }else if(decoded.role === "DeliveryPartner"){
            user = await DeliveryPartner.findById(decoded.userId);

        }else{
            return reply.status(403).send({message:"Inavlid  Role"})
        }

        if (!user) {
            return reply.status(403).send({message:"Inavlid  Refresh Token"}) 
        }

        const {accessToken,refreshToken: newRefreshToken} = generateTokens(user);
        return reply.send({message:"Token Refreshed",
            accessToken,
            refreshToken: newRefreshToken,
    
        });
       

        
    } catch (error) {
        return reply.status(403).send({message:"Inavlid refresh Token"});
    }
};


export const fetchUser = async (req, reply ) => {

    try {
        const {userId, role} = req.user;
        let user ;
        if (role === "Customer") {
            user = await Customer.findById(userId);
            
        }else if(role === "DeliveryPartner"){
            user = await DeliveryPartner.findById(userId);

        }else{
            return reply.status(403).send({message:"Inavlid  Role"})
        }

        if (!user) {
            return reply.status(403).send({message:"User not found"}) 
        }

        reply.send({message:"User Fetched Succesfully",
           user,
        });
        
    } catch (error) {
        return reply.status(500).send({meassage:"An Error Occured" , error})
        
    }
    
};